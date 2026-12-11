// Art QA: screenshots of every place characters appear. Usage: node art_qa.js → out/qa_art/*.png
const {chromium}=require('playwright'),serve=require('./serve'),fs=require('fs');fs.mkdirSync('../out/qa_art',{recursive:true});
(async()=>{const {server,url}=await serve();const b=await chromium.launch();
const mk=async vp=>{const c=await b.newContext(vp);const p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));
  await p.addInitScript(()=>localStorage.setItem('starfall-ascent-prefs',JSON.stringify({music:0,sfx:0,tutDone:1,guideSeen:1,tips:false,tipsSeen:['move','attack','swap','sun','moon','ult']})));await p.goto(url);await p.waitForTimeout(1500);return p;};
const D={viewport:{width:1280,height:720}},P={viewport:{width:844,height:390},hasTouch:true,isMobile:true,deviceScaleFactor:2};
const shot=(p,n)=>p.screenshot({path:'../out/qa_art/'+n+'.png'});
for(const [tag,vp] of [['desk',D],['phone',P]]){const p=await mk(vp);
  await p.evaluate(()=>__sf.builds());await p.waitForTimeout(1200);await shot(p,tag+'_builds');
  await p.evaluate(()=>__sf.party());await p.waitForTimeout(1000);await shot(p,tag+'_party');
  await p.evaluate(()=>__sf.riftFight('rift_border',['kairos','agnes'==='x'?'':'ines','bram'],{tier:1}));await p.waitForTimeout(1500);
  for(let i=0;i<8;i++){await p.evaluate(i=>{__sf.p().iframe=9;__sf.tap();if(i===4)__sf.swapTo(1);},i);await p.waitForTimeout(180);}await shot(p,tag+'_battle');
  await p.evaluate(()=>{__sf.p().iframe=9;__sf.cast('ult');});await p.waitForTimeout(500);await shot(p,tag+'_battle_ult');
  await p.goto(url);await p.waitForTimeout(1200);await p.evaluate(()=>{const s=__sf.save();s.ch1Clears=1;s.ch1b={done:true,i:0,k:null,roster:['kairos'],met:['kairos'],flags:{}};});
  await p.evaluate(()=>__sf.mxBegin());await p.waitForTimeout(1500);{const bt=await p.$('#overlay:not([hidden]) [data-primary]');if(bt)await bt.click().catch(()=>{});}await p.waitForTimeout(1500);await p.keyboard.down('KeyD');await p.waitForTimeout(600);await shot(p,tag+'_map');await p.keyboard.up('KeyD');
  console.log(tag,'errors:',p.errs.slice(0,2).join(' | ')||'none');await p.context().close();}
// cutscenes and special looks (desk)
const p=await mk(D);
const cut=async(n)=>{await p.waitForTimeout(700);await shot(p,'cut_'+n);};
await p.evaluate(()=>{const s=__sf.save();s.ch1Clears=1;s.ch1b={done:true,i:0,k:null,roster:['kairos'],met:['kairos'],flags:{}};});await p.evaluate(()=>__sf.ch2(true));await cut('archive_grey_lucas');
for(let i=0;i<9;i++)await p.evaluate(()=>__sf.cutNext());await cut('ch2_scene1');
for(const [m,party,n] of [['mem_bread',['kairos'],'kid_kairos'],['carry',['ines','bram'],'carry'],['morning',['lucan'],'kid_lucas'],['market',['kairos'],'unarmed_walk']]){
  await p.goto(url);await p.waitForTimeout(1200);await p.evaluate(([m,party])=>__sf.mission(m,party),[m,party]);await p.waitForTimeout(1800);await shot(p,'mission_'+n);}
// a Chapter 1 story cutscene with several actors
await p.goto(url);await p.waitForTimeout(1200);await p.evaluate(()=>{const s=__sf.save();s.ch1b={i:0,k:'Scene 14#0',roster:['kairos','ines','bram','theo','lucan','dess','cass'],met:['kairos','ines','bram','theo','lucan','dess','cass','noemi'],flags:{}};});
await p.evaluate(()=>__sf.ch1(false));for(let i=0;i<30;i++){await p.evaluate(()=>__sf.cutNext());}await cut('ch1_late');
console.log('cut errors:',p.errs.slice(0,3).join(' | ')||'none');
await b.close();server.close();})();
