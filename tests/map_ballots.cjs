// End-to-end, isolated: a fresh browser and the real Worker backed by :memory:
// SQLite. Every request is routed locally. No production ballot is cast.
const {chromium}=require('playwright'), {DatabaseSync}=require('node:sqlite'), assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'), docs=path.join(root,'docs'), prefix='/awesome-big-bench/', origin='https://yiming-shi.com', base=origin+prefix;
(async()=>{
  const {fetchBallot}=await import('../vote-service/worker.mjs'),sql=new DatabaseSync(':memory:');
  sql.exec(fs.readFileSync(path.join(root,'vote-service/schema.sql'),'utf8'));
  const prep=(q,args=[])=>({bind:(...xs)=>prep(q,xs),first:async()=>sql.prepare(q).get(...args)??null,run:async()=>sql.prepare(q).run(...args)});
  const env={VOTES:{prepare:prep},ALLOWED_ORIGINS:origin,CAMPAIGN_ID:'xhs-benchmarks-01',CLOSES_AT:'2099-01-01T00:00:00Z',VOTING_OPEN:'true'};
  const browser=await chromium.launch(process.env.CHROME_CHANNEL?{channel:process.env.CHROME_CHANNEL}:{});
  try{for(const lang of ['zh/','']){
    const ctx=await browser.newContext({viewport:{width:lang?390:1280,height:844}});
    let optionalIndexFailures=0,indexRequests=0,cardFetches=0,denyData=false,roundReads=0,roundFailure=false;
    const page=await ctx.newPage(),errors=[];page.setDefaultTimeout(10000);page.on('pageerror',e=>errors.push(e.message));
    await ctx.route('**/*',async route=>{
      const r=route.request(),u=new URL(r.url());
      if(u.origin!==origin||!u.pathname.startsWith(prefix))return route.abort();
      if(u.pathname.startsWith(prefix+'api/')){
        if(u.pathname.endsWith('/v1/status')&&!u.search){roundReads++;if(roundFailure)return route.fulfill({status:503,json:{error:'storage_unavailable'}});}
        const opts={method:r.method(),headers:await r.allHeaders()};if(r.method()==='POST')opts.body=r.postData();
        const response=await fetchBallot(new Request(u,opts),env);
        return route.fulfill({status:response.status,headers:Object.fromEntries(response.headers),body:await response.text()});
      }
      if(/parts\/cards-/.test(u.pathname)){cardFetches++;return route.abort('failed');}
      if(u.pathname.includes('directory-index.')){indexRequests++;if(optionalIndexFailures>0){optionalIndexFailures--;return route.fulfill({status:503,body:'temporary'});}}
      if(denyData&&u.pathname.includes('/parts/'))return route.abort('failed');
      let file=path.join(docs,u.pathname.slice(prefix.length));if(u.pathname.endsWith('/'))file=path.join(file,'index.html');
      if(!file.startsWith(docs+path.sep)||!fs.existsSync(file))return route.fulfill({status:404,body:'missing'});
      return route.fulfill({path:file});
    });
    const open=(hash)=>page.goto(base+lang+hash,{waitUntil:'domcontentloaded'});
    await open('#names');await page.locator('button.map-cell').first().waitFor();
    const tally=await page.evaluate(()=>{
      const counts={direct:0,choose:0,empty:0},cells=document.querySelectorAll('button.map-cell');
      for(const c of cells){
        c.click();const s=document.querySelector('#cell-dialog[open] .detail-sheet');
        if(!s)throw Error('No sheet: '+c.textContent);
        if(c.classList.contains('no')){
          if(s.querySelector('.bench-ballot'))throw Error('Empty name has a ballot');counts.empty++;
        }else{
          if(!s.querySelector('.ballot-options button'))throw Error('No controls: '+c.textContent);
          const select=s.querySelector('#ballot-edition');
          if(select){
            if(select.value||select.options.length<3||s.dataset.entry)throw Error('Edition chosen without reader');
            if([...s.querySelectorAll('.ballot-options button')].some(b=>!b.disabled))throw Error('Family can vote before selecting');
            counts.choose++;
          }else{if(!s.dataset.entry)throw Error('Missing ID: '+c.textContent);counts.direct++;}
        }
      }return counts;
    });
    const map=await page.evaluate(()=>JSON.parse(document.querySelector('#payload').textContent).mapBallots);
    assert.equal(tally.direct,Object.values(map).filter(ids=>ids.length===1).length);
    assert.equal(tally.choose,Object.values(map).filter(ids=>ids.length>1).length);
    await open('#names?field=Coding&prefix=SWE&suffix=Bench');
    await page.selectOption('#ballot-edition','swe-bench-verified');
    const opts=page.locator('.ballot-options button');
    await opts.nth(0).click();await page.waitForFunction(()=>document.querySelector('.ballot-options button').getAttribute('aria-pressed')==='true');
    assert.equal(sql.prepare('SELECT edition FROM ballots').get().edition,'swe-bench-verified');
    await open('#browse?entry=swe-bench-verified');await opts.nth(1).click();
    await page.waitForFunction(()=>document.querySelectorAll('.ballot-options button')[1].getAttribute('aria-pressed')==='true');
    assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM ballots').get().n,1);
    await open('#names?field=Coding&prefix=SWE&suffix=Bench&edition=swe-bench-verified');
    await opts.nth(2).click();await page.waitForFunction(()=>document.querySelector('.ballot-remove').hidden);
    assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM ballots').get().n,0);
    // One shared round read for the whole editorial list; no index download or vote on view.
    roundFailure=true;await page.locator('#cell-dialog .close').click();await page.locator('.vote-entry').click();
    await page.locator('#vote-round button').waitFor();roundFailure=false;
    await page.locator('#vote-round button').click();
    const row=page.locator('#vote .vote-row[data-edition="humaneval"]');
    const controls=row.locator('.ballot-options button');
    await controls.first().waitFor();
    assert.equal(roundReads,2);assert.equal(indexRequests,0);
    assert.equal(await page.locator('.vote-row').count(),JSON.parse(fs.readFileSync(path.join(root,'web/voting-picks.json'))).length);
    await page.selectOption('#vote-field','Coding');
    assert.ok((await page.locator('.top .language-switch').getAttribute('href')).includes('vote?field=Coding'));
    assert.deepEqual(await page.locator('.vote-group:visible').evaluateAll(ns=>ns.map(n=>n.dataset.field)),['Coding']);
    for(const width of [320,390,768,1280]){
      await page.setViewportSize({width,height:844});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'vote overflow '+width);
    }
    if(process.env.VOTE_SCREENSHOTS){
      const out=process.env.VOTE_SCREENSHOTS;fs.mkdirSync(out,{recursive:true});
      await page.selectOption('#vote-field','');await page.selectOption('#appearance-mode',lang?'light':'dark');
      await page.setViewportSize({width:lang?390:1280,height:844});
      await page.screenshot({path:path.join(out,lang?'zh-phone.png':'en-desktop.png')});
    }
    await controls.nth(0).click();await page.waitForFunction(()=>document.querySelector('[data-edition="humaneval"] [aria-pressed=true]'));
    const second=page.locator('.vote-row[data-edition="swe-bench-verified"] .ballot-options button');
    await second.nth(0).click();await page.waitForFunction(()=>document.querySelector('[data-edition="swe-bench-verified"] [aria-pressed=true]'));
    assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM ballots').get().n,2);
    await second.nth(2).click();await page.waitForFunction(()=>!document.querySelector('[data-edition="swe-bench-verified"] [aria-pressed=true]'));
    await row.getByRole('link',{name:'HumanEval',exact:true}).click();const card=page.locator('#cell-info .ballot-options button');
    await page.waitForFunction(()=>document.querySelector('#cell-info .ballot-options button[aria-pressed=true]'));
    await card.nth(1).click();await page.waitForFunction(()=>document.querySelectorAll('#cell-info .ballot-options button')[1].getAttribute('aria-pressed')==='true');
    await page.locator('#cell-dialog .close').click();await page.locator('nav [data-page="vote"]').click();
    await page.waitForFunction(()=>document.querySelectorAll('[data-edition="humaneval"] .ballot-options button')[1]?.getAttribute('aria-pressed')==='true');
    await controls.nth(2).click();await page.waitForFunction(()=>document.querySelector('[data-edition="humaneval"] .ballot-remove').hidden);
    assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM ballots').get().n,0);
    await page.locator('.vote-jump').click();await page.waitForFunction(()=>document.activeElement.id==='query');
    await page.locator('nav [data-page="vote"]').click();await page.locator('#vote-query').fill('MissingVoteSample');
    await page.locator('#vote-search button').click();await page.locator('#entries .empty-actions .action').click();
    assert.ok((await page.locator('#agent-prompt').inputValue()).includes('MissingVoteSample'));
    await page.locator('#contribute-dialog .close').click();
    env.VOTING_OPEN='false';await page.locator('nav [data-page=vote]').click();
    await page.waitForFunction(()=>/closed|截止|结束/.test(document.querySelector('#vote-round').textContent));
    assert.equal(await page.locator('#vote-list .ballot-options').count(),0);env.VOTING_OPEN='true';
    // Editions keep their own cards and controls even when entered via a shortlist series link.
    await page.locator('.vote-row[data-edition="arc-agi-2"] .vote-series').click();
    await page.locator('.directory-name[data-slug="arc-agi-3"]').click();
    await page.waitForSelector('#cell-info [data-entry="arc-agi-3"]');
    await page.locator('#cell-dialog .close').click();
    await page.locator('nav [data-page=names]').click();
    assert.equal(await page.locator('.ending-links').count(),0);
    await page.locator('.map-cell[data-prefix="Game"][data-suffix="Atlas"]').click();
    await page.locator('#cell-info [data-entry="gameatlas"]').waitFor();
    await page.locator('#cell-dialog .close').click();
    await open('#names?prefix=Harness&suffix=Exam');
    await page.locator('#cell-info [data-entry="harness-exam"]').waitFor();
    await page.locator('#cell-dialog .close').click();
    await open('#names?prefix=SWE&suffix=Exam');
    await page.locator('#lookup-result a').waitFor();
    assert.ok((await page.locator('#lookup-result').innerText()).includes('2026-'));
    // Previously shared directory filters are still valid without the homepage shortcuts.
    await open('#names');await page.locator('#name-map thead a').filter({hasText:'World'}).click();
    for(const slug of ['appworld','alfworld','scienceworld','osworld-2-1','androidworld'])
      await page.locator('.directory-name[data-slug="'+slug+'"]').waitFor();
    assert.equal(await page.locator('.directory-name[data-slug="ref-realworldqa"]').count(),0);
    await page.locator('nav [data-page=names]').click();
    await page.locator('#name-map thead a').filter({hasText:'Atlas'}).click();
    await page.locator('.directory-name[data-slug="ref-mcp-atlas"]').waitFor();
    assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM ballots').get().n,0);
    // Delisting must not erase a frozen voter's old link or allow a second vote.
    await open('#browse?scope=all&q=CursorBench');await page.locator('#entries .empty-actions').waitFor();
    assert.equal(await page.locator('.directory-name[data-slug^="cursorbench"]').count(),0);
    await page.locator('nav [data-page=vote]').click();await page.fill('#vote-query','CursorBench');
    await page.locator('#vote-search button').click();
    await page.locator('.directory-name[data-slug="cursorbench-4-1"]').click();
    await page.locator('#cell-info [data-entry="cursorbench-4-1"]').waitFor();
    assert.match(await page.locator('#cell-info').innerText(),/Archived|已退出公开目录/);
    const legacy=page.locator('#cell-info .ballot-options button');
    await legacy.nth(0).click();await page.waitForFunction(()=>document.querySelector('#cell-info button[aria-pressed=true]'));
    await open('#browse?entry=cursorbench-4-1');
    await page.waitForFunction(()=>document.querySelector('#cell-info button[aria-pressed=true]'));
    await legacy.nth(1).click();await page.waitForFunction(()=>document.querySelectorAll('#cell-info .ballot-options button')[1]?.getAttribute('aria-pressed')==='true');
    assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM ballots').get().n,1);
    await legacy.nth(2).click();await page.waitForFunction(()=>document.querySelector('#cell-info .ballot-remove')?.hidden);
    assert.equal(sql.prepare('SELECT COUNT(*) AS n FROM ballots').get().n,0);
    // A reload with a genuinely empty cache. One failed automatic retry, then
    // successful manual Retry, must still open the requested non-featured edition.
    optionalIndexFailures=2;indexRequests=0;
    await page.goto(base+lang+'?fresh=1#browse?entry=ref-hotpotqa',{waitUntil:'domcontentloaded'});
    const retry=page.locator('#entries button').filter({hasText:lang?'重试':'Retry'});
    await retry.click();await page.waitForSelector('#cell-info [data-entry="ref-hotpotqa"]');
    assert.equal(indexRequests,3);await page.locator('#cell-dialog .close').click();
    denyData=true;await page.getByRole('button',{name:lang?'全部收录':'All entries',exact:true}).click();
    const checked=await page.evaluate(()=>{
      const all=[...document.querySelectorAll('.directory-row .directory-name')];
      for(const b of all){b.click();const card=document.querySelector('#cell-info .detail-sheet');if(card.dataset.entry!==b.dataset.slug||!card.querySelector('.bench-ballot')||!card.querySelector('.card-lead')||!card.querySelector('.card-footer a'))throw Error('Incomplete: '+b.dataset.slug);}
      return all.length;
    });
    assert.equal(checked,await page.evaluate(()=>JSON.parse(document.querySelector('#payload').textContent).catalogSize));
    assert.equal(cardFetches,0);assert.deepEqual(errors,[]);
    console.log(lang||'en',{...tally,checked,cardFetches},'Open: recommend → change in Directory → withdraw on map. No shared family vote.');
    await page.close();await ctx.close();
  }}finally{await browser.close();sql.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
