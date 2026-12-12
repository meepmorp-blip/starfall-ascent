// Checks the Ultimate cut-in: the battle pauses, the clip shows, then the Ultimate fires. Usage: node ult_check.js [id]
const {chromium}=require('playwright'),serve=require('./serve');const id=process.argv[2]||'cain';
(async()=>{const {server,url}=await serve();const b=await chromium.launch();
for(const [tag,vp] of [['desk',{viewport:{width:1280,height:720}}],['phone',{viewport:{width:844,height:390},hasTouch:true,isMobile:true,deviceScaleFactor:2}]]){
 const c=await b.newContext(vp);const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{Object.defineProperty(navigator,'webdriver',{get:()=>false});localStorage.setItem('starfall-ascent-prefs',JSON.stringify({music:0,sfx:0,tutDone:1,guideSeen:1,tips:false,tipsSeen:['move','attack','swap','sun','moon','ult']}));});
 await p.goto(url);await p.waitForTimeout(1200);
 await p.evaluate(id=>__sf.riftFight('rift_border',[id,'moth','seth'],{tier:1}),id);await p.waitForTimeout(2500);
 const hp0=await p.evaluate(()=>__sf.en().reduce((a,e)=>a+(e.dead?0:e.hp),0));
 await p.evaluate(()=>{__sf.pn(100);__sf.cast('ult');});await p.waitForTimeout(900);
 const mid=await p.evaluate(()=>({st:__sf.st(),ov:!!document.querySelector('.ult-ov'),pn:Math.round(__sf.team().pn)}));
 await p.screenshot({path:'../out/ult_'+tag+'_mid.png'});
 await p.waitForTimeout(2600);
 const after=await p.evaluate(()=>({st:__sf.st(),ov:!!document.querySelector('.ult-ov'),pn:Math.round(__sf.team().pn),hp:__sf.en().reduce((a,e)=>a+(e.dead?0:e.hp),0)}));
 await p.screenshot({path:'../out/ult_'+tag+'_after.png'});
 console.log(tag,'during:',JSON.stringify(mid),'after:',JSON.stringify(after),'enemy hp',Math.round(hp0),'->',Math.round(after.hp),'errors:',errs.slice(0,2).join('|')||'none');await c.close();}
await b.close();server.close();})();
