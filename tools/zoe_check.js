// Screens to check an image-sprite character: party select card, battle (walking + attacking). Usage: node zoe_check.js [id]
const {chromium}=require('playwright'),serve=require('./serve');const id=process.argv[2]||'zoe';
(async()=>{const {server,url}=await serve();const b=await chromium.launch();
for(const [n,vp] of [['desk',{viewport:{width:1280,height:720}}],['phone',{viewport:{width:844,height:390},hasTouch:true,isMobile:true,deviceScaleFactor:2}]]){
 const ctx=await b.newContext(vp);const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>localStorage.setItem('starfall-ascent-prefs',JSON.stringify({music:0,sfx:0,tutDone:1,guideSeen:1,tips:false,tipsSeen:['move','attack','swap','sun','moon','ult']})));
 await p.goto(url);await p.waitForTimeout(1200);
 await p.evaluate(id=>{const s=__sf.save();s.party=[id,'nia','basil'];},id);await p.evaluate(()=>__sf.party());await p.waitForTimeout(900);await p.screenshot({path:'../out/'+id+'_party_'+n+'.png'});
 await p.evaluate(id=>__sf.fight([id,'nia','basil'],{tier:1}),id);await p.waitForTimeout(1200);
 for(let i=0;i<10;i++){await p.keyboard.down('KeyD');await p.waitForTimeout(80);if(i%3===2)await p.evaluate(()=>__sf.tap());}
 await p.screenshot({path:'../out/'+id+'_battle_'+n+'.png'});await p.keyboard.up('KeyD');
 console.log(n,'errors:',errs.slice(0,2).join(' | ')||'none');await ctx.close();}
await b.close();server.close();})();
