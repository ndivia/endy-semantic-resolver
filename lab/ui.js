function installLab(){
  'use strict';
  const $=id=>document.getElementById(id);
  const core=createResolver(createCardProtocol());
  const demoLibrary=[{id:'demo-blonde',label:'blonde hair',aliases:['fair hair'],path:'character.attributes.hair'},{id:'demo-pony',label:'low ponytail',path:'character.attributes.hair'},{id:'demo-blue',label:'blue eyes',path:'character.attributes.faceEyes'}];
  let pending=false, validated=null, origin='', started=0;
  const status=s=>{$('status').textContent=s;};
  const text=(tag,value,cls)=>{const e=document.createElement(tag);e.textContent=value;if(cls)e.className=cls;return e;};
  const download=(name,value)=>{const u=URL.createObjectURL(new Blob([value],{type:'application/json'}));const a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),2000);};
  const source=()=>$('source').value;
  const mode=()=>$('mode').value;
  const target=()=>$('target').value;
  const lib=()=>core.libraryCheck(core.parseJSON($('library').value||'[]'));
  function invalidate(clear=false){
    validated=null;$('approve').checked=false;$('export').disabled=true;$('report').disabled=true;$('card').value='';$('preview').replaceChildren();
    if(clear){$('raw').value='';$('proposal').value='';origin='';}
  }
  function busy(value){
    pending=value;
    for(const id of ['source','mode','target','library','tagSubject','run','manual','sample','proposal','validate','retain','approve','export','report'])$(id).disabled=value;
    if(!value){$('export').disabled=!validated||!$('approve').checked;$('report').disabled=!validated;}
  }
  function proposal(){return core.parseJSON($('proposal').value);}
  function syncApproval(){
    $('export').disabled=pending||!validated||!$('approve').checked;
    $('report').disabled=pending||!validated;
  }
  function option(value,label){const o=document.createElement('option');o.value=value;o.textContent=label;return o;}
  function showReview(){
    invalidate();
    try{
      const card=core.cardInput(source());
      if(card){
        validated={bypass:true,card,source:source()};
        $('preview').append(text('p','Valid ENDY Card — bypass. No semantic processing or target projection.'));
        $('card').value=JSON.stringify(card,null,2);status('Card validated. Confirm to export unchanged data.');syncApproval();return;
      }
      const p=proposal();
      const r=core.review(source(),p,target(),lib(),mode());
      validated={p,r,source:source(),target:target(),mode:mode(),library:lib()};
      $('preview').append(text('p','Subjects: '+(r.subjects.join(', ')||'none')+' · '+r.rows.length+' exact source fragments · '+origin));
      r.rows.forEach((row,i)=>{
        const panel=document.createElement('article');
        panel.className='fragment';
        panel.append(text('span',row.status+(row.matches.length?' · '+row.matches.join(', '):''),'pill'),text('pre',row.text));
        const path=document.createElement('select');
        path.setAttribute('aria-label','Field for fragment '+(i+1));
        path.append(option('','Unresolved / separator'));
        for(const [k,v] of Object.entries(core.owners))path.append(option(k,v+' · '+k));
        path.value=row.path||'';
        const subject=document.createElement('select');
        subject.setAttribute('aria-label','Subject for fragment '+(i+1));
        subject.append(option('','Global / unassigned'),...r.subjects.map(id=>option(id,id)));
        subject.value=row.subjectId||'';
        const update=(changedPath)=>{
          const current=proposal();
          const item=current.segments[i];
          item.path=path.value||null;
          if(changedPath&&item.path&&core.isGlobal(item.path))subject.value='';
          if(changedPath&&item.path&&!core.isGlobal(item.path)&&!subject.value&&r.subjects.length===1)subject.value=r.subjects[0];
          item.subjectId=subject.value||null;
          $('proposal').value=JSON.stringify(current,null,2);showReview();
        };
        path.onchange=()=>update(true);subject.onchange=()=>update(false);
        panel.append(path,subject);$('preview').append(panel);
      });
      const n=r.rows.filter(x=>x.status==='unresolved').length;
      status(n?`${n} unresolved fragment(s). Assign a field or explicitly retain in additionalText.`:'Review validated. Check the semantic ownership before approval.');
      syncApproval();
    }catch(e){status('Review blocked: '+e.message);invalidate();}
  }
  function loadSample(){
    invalidate(true);const f=fixture();$('source').value=f.source;$('mode').value='natural';$('target').value='character';
    $('proposal').value=JSON.stringify(f.proposal,null,2);origin='MANUAL FIXTURE (not AI)';showReview();
  }
  async function run(){
    if(pending)return;
    invalidate(true);
    try{
      if(!source().trim())throw Error('Enter source text');
      if(core.cardInput(source())){origin='CARD BYPASS';showReview();return;}
      if(mode()==='tags'){
        const p=core.tags(source(),$('tagSubject').value||null,lib());
        $('proposal').value=JSON.stringify(p,null,2);origin='DETERMINISTIC TAG MATCH';showReview();return;
      }
      if(typeof window.resolverNativeAI!=='function')throw Error('Native AI unavailable. Open inside Perchance or use Manual proposal / S01 fixture.');
      const prompt=core.instruction(source(),mode());
      busy(true);started=performance.now();status('Requesting Perchance text inference…');
      const raw=await window.resolverNativeAI(prompt);
      $('raw').value=raw;origin='PERCHANCE AI · '+((performance.now()-started)/1000).toFixed(1)+' s';
      $('proposal').value=raw;
      busy(false);showReview();
    }catch(e){busy(false);status('Resolution failed: '+e.message);}
  }
  function manual(){
    if(pending)return;invalidate();
    try{
      if(core.cardInput(source())){showReview();return;}
      if(!source().trim())throw Error('Enter source text');
      if(!$('proposal').value.trim())$('proposal').value=JSON.stringify({subjects:[],segments:[{text:source(),path:null,subjectId:null}]},null,2);
      origin='MANUAL REVIEW';showReview();
    }catch(e){status(e.message);}
  }
  function exportResult(){
    if(pending||!validated||!$('approve').checked)return;
    try{
      if(validated.source!==source())throw Error('Source changed');
      let card;
      if(validated.bypass){card=core.cardInput(source());}
      else{
        const r=core.exportCard(source(),proposal(),target(),lib(),{approved:true,mode:mode(),retainUnresolved:$('retain').checked});
        card=r.card;
      }
      const value=JSON.stringify(card,null,2)+'\n';
      $('card').value=value;download('endy-card.json',value);status('ENDY Card validated and exported. No Studio modified.');
    }catch(e){status('Export blocked: '+e.message);}
  }
  $('source').oninput=()=>{invalidate(true);status('Source changed. Resolve again.');};
  $('mode').onchange=()=>{invalidate(true);status('Mode changed. Resolve again.');};
  $('target').onchange=()=>{if($('proposal').value.trim()||validated?.bypass)showReview();else invalidate();};
  $('library').oninput=()=>{invalidate(true);status('Library changed. Resolve again.');};
  $('tagSubject').onchange=()=>{invalidate(true);status('Tag subject changed. Resolve again.');};
  $('proposal').oninput=()=>{invalidate();status('Proposal edited. Validate before approval.');};
  $('retain').onchange=()=>{$('approve').checked=false;syncApproval();};
  $('approve').onchange=syncApproval;
  $('run').onclick=run;$('manual').onclick=manual;$('sample').onclick=loadSample;$('validate').onclick=showReview;$('export').onclick=exportResult;
  $('report').onclick=()=>{if(validated)download('endy-resolver-review.json',JSON.stringify({origin,source:source(),proposal:validated.p||null,review:validated.r||null,bypass:!!validated.bypass,rawResponse:$('raw').value},null,2));};
  $('library').value=JSON.stringify(demoLibrary,null,2);
  status('Ready. Load S01 or enter text. Native AI: '+(typeof window.resolverNativeAI==='function'?'adapter present (live service not yet tested)':'unavailable in this environment'));
}
