// Battle-pose contact sheet: each listed animation at 4 moments, rendered in a real fight. Usage: node anim_sheet.js [out.png]
const {chromium}=require('playwright'),serve=require('./serve'),fs=require('fs');
const LIST=[['seth',['bolt','boltf','wind','petri']],['cain',['w1','w4','fan','bite','drain']],['nia',['absorb','release','quake']],['moth',['ent']]];
(async()=>{const {server,url}=await serve();const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:2});
await p.addInitScript(()=>{localStorage.setItem('starfall-ascent-prefs',JSON.stringify({music:0,sfx:0,tutDone:1,guideSeen:1,tips:false,meter:false,tipsSeen:['move','attack','swap','sun','moon','ult']}));const r=window.requestAnimationFrame.bind(window);window.__hold=false;window.requestAnimationFrame=f=>window.__hold?0:r(f);});
await p.goto(url);await p.waitForTimeout(600);const tiles=[];
for(const [id,keys] of LIST){await p.evaluate(id=>{window.__hold=false;__sf.fight([id],{tier:1});},id);await p.waitForTimeout(900);
  for(const k of keys)for(const f of [0.15,0.4,0.6,0.85]){
    const box=await p.evaluate(([k,f])=>{window.__hold=true;__sf.room().pool=[];for(const e of __sf.en())e.dead=true;const pl=__sf.p();pl.face=1;pl.kanDir=null;
      const d=0.8;pl.kan={k,t0:0,d};const T0=performance.now();pl.kan.t0=-1e9;window.__T=window.__T||0;
      // set the anim progress directly: kanOf uses (T - t0)/d, so put t0 = T - f*d
      return {k,f};},[k,f]);
    await p.evaluate(([k,f])=>{const pl=__sf.p();const D=0.8;const now=__sf.fx?0:0;pl.kan={k,t0:0,d:D};},[k,f]);
    await p.evaluate(([k,f])=>{const pl=__sf.p();pl.kan.t0=(window.__sfT?window.__sfT():0);},[k,f]);
    const pos=await p.evaluate(([k,f])=>{const pl=__sf.p();const H=__sf.hud();pl.kan={k,t0:__sf.now()-f*0.8,d:0.8};__sf.renderNow();return {x:H.ox+pl.x*H.scale,y:H.oy+pl.y*H.scale,s:H.scale};},[k,f]);
    const buf=await p.screenshot({clip:{x:pos.x-70*pos.s,y:pos.y-80*pos.s,width:140*pos.s,height:110*pos.s}});tiles.push({id,k,f,buf:buf.toString('base64')});}}
const out=await p.evaluate(async T=>{const W=160,H=130,cols=4;const c=document.createElement('canvas');c.width=W*cols+90;c.height=H*Math.ceil(T.length/cols);const g=c.getContext('2d');g.fillStyle='#17131F';g.fillRect(0,0,c.width,c.height);
  for(let i=0;i<T.length;i++){const im=new Image();im.src='data:image/png;base64,'+T[i].buf;await im.decode();const x=90+(i%cols)*W,y=Math.floor(i/cols)*H;g.drawImage(im,x,y,W-4,H-4);if(i%cols===0){g.fillStyle='#E8C878';g.font='bold 12px sans-serif';g.fillText(T[i].id,6,y+40);g.fillStyle='#EDE6F5';g.fillText(T[i].k,6,y+58);}}
  return c.toDataURL();},tiles);
fs.writeFileSync(process.argv[2]||'../docs/art/ch2_battle_anims.png',Buffer.from(out.split(',')[1],'base64'));console.log('saved',tiles.length,'tiles');await b.close();server.close();})();
