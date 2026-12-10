// Screenshot of a Tier III rift fight with the damage meter, desk and phone. Usage: node meter_shot.js
const {chromium}=require('playwright'),serve=require('./serve');
(async()=>{const {server,url}=await serve();const b=await chromium.launch();
for(const [n,vp] of [['desk',{viewport:{width:1280,height:720}}],['phone',{viewport:{width:844,height:390},hasTouch:true,isMobile:true,deviceScaleFactor:2}]]){
 const ctx=await b.newContext(vp);const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>localStorage.setItem('starfall-ascent-prefs',JSON.stringify({music:0,sfx:0,tutDone:1,guideSeen:1,tipsSeen:['move','attack','swap','sun','moon','ult'],tips:false})));
 await p.goto(url);await p.waitForTimeout(600);await p.evaluate(()=>__sf.riftFight('rift_border',['nia','zoe','basil'],{tier:3}));
 for(let i=0;i<24;i++){await p.evaluate(i=>{const pl=__sf.p();pl.iframe=99;if(i%6===5)__sf.swapTo((i/6|0)%3);else __sf.tap();__sf.cast('sun');__sf.cast('moon');},i);await p.waitForTimeout(250);}
 await p.screenshot({path:'../out/meter_'+n+'.png'});console.log(n,errs.slice(0,2).join(' | '));await ctx.close();}
await b.close();server.close();})();
