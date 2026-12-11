// Screenshots of every splash-art spot. Usage: node splash_check.js → out/qa_splash/*.png
const {chromium}=require('playwright'),serve=require('./serve'),fs=require('fs');fs.mkdirSync('../out/qa_splash',{recursive:true});
(async()=>{const {server,url}=await serve();const b=await chromium.launch();
for(const [tag,vp] of [['desk',{viewport:{width:1280,height:720}}],['phone',{viewport:{width:844,height:390},hasTouch:true,isMobile:true,deviceScaleFactor:2}]]){
 const c=await b.newContext(vp);const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>localStorage.setItem('starfall-ascent-prefs',JSON.stringify({music:0,sfx:0,tutDone:1,guideSeen:1,tips:false,party:['cain','seth','basil']})));
 await p.goto(url);await p.waitForTimeout(1200);
 const s=async n=>{await p.waitForTimeout(1100);await p.screenshot({path:'../out/qa_splash/'+tag+'_'+n+'.png'});};
 await p.evaluate(()=>__sf.home());await s('home');
 await p.evaluate(()=>__sf.builds());await s('builds');
 await p.evaluate(()=>__sf.gallery());await s('gallery');
 await p.evaluate(()=>__sf.openSplash('kairos'));await s('viewer');await p.evaluate(()=>document.querySelector('.spl-ov')&&document.querySelector('.spl-ov').remove());
 await p.evaluate(()=>__sf.party());await s('party');
 await p.evaluate(()=>__sf.joinCard('moth'));await s('join');
 console.log(tag,'errors:',errs.slice(0,2).join(' | ')||'none');await c.close();}
await b.close();server.close();})();
