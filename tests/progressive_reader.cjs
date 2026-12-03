// Optional integration test: NODE_PATH may point to an existing Playwright install.
// Record requests: the website must not fetch the offline file or full catalog on first visit.
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const docs=path.resolve(__dirname,'../docs'),requests=[];
const counts=JSON.parse(fs.readFileSync(path.join(docs,'index.html'),'utf8').match(/id="payload">(.*?)<\/script>/s)[1]);
const server=http.createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost'),f=path.join(docs,url.pathname,url.pathname.endsWith('/')?'index.html':'');
  if(!f.startsWith(docs+path.sep)||!fs.existsSync(f)){res.writeHead(404).end();return;}
  requests.push(url.pathname);
  const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.woff2':'font/woff2','.svg':'image/svg+xml','.png':'image/png'};
  res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'}).end(fs.readFileSync(f));
});
(async()=>{
  await new Promise(ok=>server.listen(0,'127.0.0.1',ok));
  const base='http://127.0.0.1:'+server.address().port+'/';
  const browser=await chromium.launch(process.env.CHROME_CHANNEL?{channel:process.env.CHROME_CHANNEL}:{});
  try{
    for(const [locale,title,contribute] of [['zh/','评分','参与共建'],['','Scoring','Contribute']]){
      const ctx=await browser.newContext({permissions:['clipboard-read','clipboard-write'],viewport:{width:390,height:844}});
      await ctx.route('**/v1/status?*',r=>r.fulfill({json:{open:false,phase:'pending',campaign:'xhs-benchmarks-01',closesAt:null}}));
      const page=await ctx.newPage(),errors=[];page.setDefaultTimeout(8000);page.on('pageerror',e=>errors.push(e.message));
      const before=requests.length;
      await page.goto(base+locale,{waitUntil:'commit'});
      await page.locator('button.map-cell').first().waitFor();
      assert.equal(await page.locator('.map-cell').count(),counts.names.length);
      assert.ok(!requests.slice(before).some(x=>x.includes('/parts/')||x.includes('/offline/')));
      // A manual cell is a reference card, whereas the dice start a repeatable draw.
      await page.selectOption('#names-field','RSI');
      const eligible=await page.locator('.map-cell.no').count();assert.ok(eligible>1);
      await page.locator('.map-cell.no').first().click();assert.ok(await page.locator('#roll-again').isHidden());
      await page.locator('#cell-dialog .close').click();
      await page.locator('#pick-name').click();
      const again=page.getByRole('button',{name:locale?'再摇一次':'Roll again',exact:true});
      const seen=new Set(),firstPosition=await again.boundingBox();let last;
      for(let draw=0;draw<eligible;draw++){
        const title=await page.locator('#cell-title').innerText();
        assert.ok(!seen.has(title));seen.add(title);last=title;
        assert.equal(await page.locator('#cell-info .badge.no').count(),1);
        const pos=await again.boundingBox();assert.ok(Math.abs(pos.y-firstPosition.y)<2);
        assert.ok(await again.evaluate(b=>b===document.activeElement));
        await again.press('Enter');
      }
      assert.notEqual(await page.locator('#cell-title').innerText(),last);
      const hash=new URL(await page.locator('#cell-dialog .language-switch').getAttribute('href'));
      assert.ok(hash.hash.includes('field=RSI')&&hash.hash.includes('roll=1'));
      const current=await page.locator('#cell-title').innerText();
      await page.locator('#cell-dialog .copy-pr').click();
      assert.ok((await page.evaluate(()=>navigator.clipboard.readText())).includes(current));
      await page.keyboard.press('Escape');await page.waitForFunction(()=>document.activeElement.id==='pick-name'&&!new URLSearchParams(location.hash.split('?')[1]).has('roll'));
      await page.selectOption('#names-field','');
      const link=page.locator('.offline-download');assert.ok(await link.getAttribute('download')!==null);
      await page.getByRole('link',{name:contribute,exact:true}).click();
      await page.locator('#copy-agent-prompt').click();
      assert.match(await page.evaluate(()=>navigator.clipboard.readText()),/CONTRIBUTING.md/);
      await page.locator('#contribute-dialog .close').click();
      await page.getByRole('link',{name:'HumanEval',exact:false}).first().click();
      await page.locator('.score-rule').waitFor();assert.match(await page.locator('.score-rule').innerText(),/pass@k/i);
      assert.equal(await page.locator('.score-note h3').innerText(),title);
      assert.ok(!requests.slice(before).some(x=>x.includes('directory-index')||x.includes('reports-')));
      await page.locator('.copy-pr').click();assert.match(await page.evaluate(()=>navigator.clipboard.readText()),/humaneval/);
      await page.locator('.report-sources>summary').click();await page.locator('.reported-versions a').first().waitFor({state:'attached'});
      assert.ok(requests.slice(before).some(x=>x.includes('reports-')));
      await page.locator('#cell-dialog .close').click();
      await page.locator('nav [data-page="directory"]').click();
      await page.locator('.directory-row').first().waitFor();
      assert.equal(await page.locator('.directory-row').count(),counts.featured.length);
      assert.ok(!requests.slice(before).some(x=>x.includes('directory-index')));
      await page.locator('#scope-all').click();await page.waitForFunction(n=>document.querySelectorAll('.directory-row').length===n,counts.catalogSize);
      await page.locator('#scope-featured').click();assert.equal(await page.locator('.directory-row').count(),counts.featured.length);
      await page.locator('#query').fill('OSWorld');await page.locator('#scope-all[aria-pressed=true]').waitFor();
      await page.locator('.directory-name[data-slug="osworld"]').click();
      await page.locator('.score-rule').waitFor();
      assert.equal(await page.locator('#cell-title').innerText(),'OSWorld');
      await page.locator('#cell-dialog .close').click();
      await page.locator('#query').fill('');await page.selectOption('#release-filter','Kimi-K3.1-Pro');
      await page.locator('.directory-name[data-slug="babyvision"]').waitFor();
      assert.ok(page.url().includes('report=Kimi-K3.1-Pro'));
      assert.ok((await page.locator('#report-original').getAttribute('href')).includes('moonshotai/Kimi-K3.1-Pro/blob/'));
      assert.ok((await page.locator('header .language-switch').evaluate(a=>{a.dispatchEvent(new Event('focusin',{bubbles:true}));return a.href})).includes('report=Kimi-K3.1-Pro'));
      await page.locator('.directory-name[data-slug="babyvision"]').click();await page.locator('.model-cards summary').click();
      assert.ok((await page.locator('.model-cards a').filter({hasText:'Kimi-K3.1-Pro'}).getAttribute('href')).includes('#L'));
      await page.locator('#cell-dialog .close').click();
      await page.selectOption('#release-filter','GLM-5.3');await page.locator('.directory-name[data-slug="nl2repo-bench"]').waitFor();
      assert.equal(await page.locator('.directory-name[data-slug="babyvision"]').count(),0);
      await page.locator('#query').fill('no-such-test');await page.locator('#entries .empty-actions').waitFor();
      assert.equal(await page.locator('#entries .empty-actions .action').count(),0);
      await page.locator('#entries .empty-actions button').click();await page.locator('.directory-name[data-slug="babyvision"]').waitFor();assert.equal(await page.locator('#release-filter').inputValue(),'');
      await page.selectOption('#release-filter','MiniMax-M3');
      await page.locator('.directory-name[data-slug="swe-atlas-qna"]').click();
      await page.locator('.model-cards summary').click();
      assert.ok((await page.locator('.model-cards').getByRole('link',{name:'MiniMax-M3',exact:true}).getAttribute('href')).includes('MiniMaxAI/MiniMax-M3/blob/'));
      await page.locator('#cell-dialog .close').click();
      for(const lab of ['Meta','MiniMax','NVIDIA','Mistral AI'])assert.equal(await page.locator('#release-filter optgroup[label="'+lab+'"]').count(),1);
      // Home lookup: checked cells, truly uncatalogued names and retained punctuation.
      await page.locator('nav [data-page="names"]').click();
      const input=page.locator('#lookup-query'),out=page.locator('#lookup-result');
      const look=async name=>{await input.fill(name);await input.press('Enter');};
      await page.selectOption('#names-field','RSI');await look('swe BENCH');
      assert.equal(await page.locator('.lookup-hit').getAttribute('data-prefix'),'SWE');
      await page.locator('.lookup-hit').press('Enter');await page.locator('#cell-dialog[open]').waitFor();await page.keyboard.press('Escape');
      await page.waitForFunction(()=>!document.querySelector('#cell-dialog').open&&document.activeElement.matches('.lookup-hit'));
      await look('SWE-Dojo');await out.getByText('SWE-Dojo',{exact:true}).waitFor();
      assert.match(await out.innerText(),/20\d\d-\d\d-\d\d/);
      assert.equal(await page.locator('.map-cell.no.lookup-hit').count(),1);
      await look('MCP Atlas');await out.getByRole('link',{name:'MCP-Atlas',exact:true}).click();
      await page.locator('.score-rule').waitFor();assert.equal(await page.locator('#cell-title').innerText(),'MCP-Atlas');await page.keyboard.press('Escape');
      await look('RefCOCO+');await out.getByRole('link',{name:'RefCOCO+',exact:true}).waitFor();assert.equal(await out.getByRole('link',{name:'RefCOCO',exact:true}).count(),0);
      await look('Absent Test Ω');await out.getByRole('button').click();
      assert.ok((await page.evaluate(()=>navigator.clipboard.readText())).includes('Absent Test Ω'));
      assert.ok((await out.innerText()).includes(locale?'还没查过':'No name check'));
      const alt=await page.locator('header .language-switch').evaluate(a=>{a.dispatchEvent(new Event('focusin',{bubbles:true}));return a.href;});
      assert.equal(new URLSearchParams(new URL(alt).hash.split('?')[1]).get('q'),'Absent Test Ω');
      assert.deepEqual(errors,[]);await ctx.close();
    }
    // A failed index fetch is not an unrecorded name. A late reply cannot replace a newer query.
    const recovery=await browser.newPage();let deny=true,releaseGate,started;
    const waiting=new Promise(ok=>started=ok),resume=new Promise(ok=>releaseGate=ok);
    await recovery.route('**/parts/directory-index.*.json',async route=>{
      if(deny){await route.fulfill({status:404,body:'not available'});return;}
      started();await resume;await route.continue();
    });
    await recovery.goto(base+'#names?q=UnrecordedFixture');
    const result=recovery.locator('#lookup-result');
    await result.getByRole('button',{name:'Retry'}).waitFor();assert.ok(!(await result.innerText()).includes('No name check'));
    deny=false;await result.getByRole('button',{name:'Retry'}).click();await waiting;
    await recovery.locator('#lookup-query').fill('SWE-Dojo');await recovery.locator('#lookup-query').press('Enter');releaseGate();
    await recovery.waitForLoadState('networkidle');assert.match(await result.innerText(),/SWE-Dojo/);
    await recovery.close();
    const p=await browser.newPage();await p.context().setOffline(true);await p.goto('file://'+path.join(docs,'offline/awesome-big-bench-zh.html')+'#browse?entry=osworld');
    await p.locator('.score-rule').waitFor();assert.match(await p.locator('.score-rule').innerText(),/状态/);
    await p.locator('.report-sources>summary').click();await p.locator('.reported-versions a').first().waitFor({state:'attached'});
    await p.goto('file://'+path.join(docs,'offline/awesome-big-bench-zh.html')+'#names?roll=1');
    const firstRoll=await p.locator('#cell-title').innerText();await p.getByRole('button',{name:'再摇一次',exact:true}).click();assert.notEqual(await p.locator('#cell-title').innerText(),firstRoll);
    console.log('PASS: both locales can copy prompts and read scores/citations without downloading the archive; featured/all/search and standalone offline cards work.');
  }finally{await browser.close();server.closeAllConnections();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
