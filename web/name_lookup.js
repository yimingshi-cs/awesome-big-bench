// Ignore spelling separators, not identity-bearing symbols (RefCOCO and RefCOCO+ differ).
function lookupKey(s){
  return s.normalize('NFKC').toLowerCase().replace(/τ/g,'tau').replace(/[’‘]/g,"'").replace(/[\s_\p{Pd}]+/gu,'');
}
function lookupPrompt(name){
  return T('Verify this candidate name: {name}',{name})+'\n'+T('Check public papers and project pages for this exact benchmark name. Record the sources and search date; propose a correction or addition only if supported.');
}
function initNameLookup(locate){
  const form=$('#name-lookup'),input=$('#lookup-query'),out=$('#lookup-result');
  let ticket=0;
  form.querySelector('button').disabled=false;
  function clear(){
    ticket++;delete form.dataset.query;out.replaceChildren();
    $('.lookup-hit')?.classList.remove('lookup-hit');
  }
  function putURL(raw){
    const params=new URLSearchParams();if(raw)params.set('q',raw);
    if($('#names-field').value)params.set('field',$('#names-field').value);
    history.replaceState(history.state,'','#names'+(params.size?'?'+params:''));
  }
  async function find(scroll=true){
    clear();
    const raw=input.value.trim();if(!raw)return;
    form.dataset.query=raw;
    const key=lookupKey(raw),id=ticket,n=names.find(x=>lookupKey(x.name)===key);
    if(n){
      const reveal=(move=true)=>locate(n,move);
      out.append(el('b',n.name),el('span',n.status==='used'?T('Taken'):T('Checked {date}',{date:n.checked_on})+' · '+T('Looks open')),
        button(T('See cell'),()=>reveal().click(),'subtle'));
      reveal(scroll);
      if(scroll)putURL(raw);return;
    }
    const prior=legacyNames.find(x=>lookupKey(x.name)===key);
    if(prior){
      const record=link(T('Search record'),nameEvidence(prior));
      out.append(prior.entry?link(prior.name,'#browse?entry='+encodeURIComponent(prior.entry)):el('b',prior.name),
        el('span',T('Checked {date}',{date:prior.checked_on})+' · '+T(prior.entry?'Taken':'Looks open')),record);
      return;
    }
    out.textContent=T('Loading directory…');
    try{
      const records=await fullCatalog();
      if(id!==ticket||$('#names').hidden)return;
      const exact=s=>!!s&&lookupKey(s)===key;
      const hits=records.filter(x=>!Object.hasOwn(directoryArchive,x.slug)&&[x.name,x.display_name,x.series,...(x.aliases||[])].some(exact))
        .sort((a,b)=>Number(exact(b.display_name))-Number(exact(a.display_name))||b.date.localeCompare(a.date)||a.name.localeCompare(b.name));
      out.replaceChildren();
      if(hits.length){
        out.append(el('span',T('In the directory')));
        for(const x of hits){
          const a=link(x.display_name||x.name,recordUrl(x));
          a.setAttribute('aria-haspopup','dialog');
          a.onclick=e=>{if(!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();openEdition(x,a);}};
          out.append(a);
        }
      }else{
        const copy=button(T('Copy PR prompt'),()=>copyContribution(copy,lookupPrompt(raw)),'subtle');
        out.append(el('span',T('No name check on record.')),copy);
      }
    }catch{
      if(id===ticket&&!$('#names').hidden)out.replaceChildren(el('span',T('Directory could not be loaded.')),button(T('Retry'),()=>find(false),'subtle'));
    }
  }
  form.onsubmit=e=>{e.preventDefault();putURL(input.value.trim());find();};
  input.oninput=()=>{const was=form.dataset.query;clear();if(was)putURL('');};
  return {clear(){input.value='';clear();putURL('');},restore(raw,run){
    clear();input.value=raw;
    if(raw&&run)find(false);
    else if(raw)form.dataset.query=raw;
  }};
}
