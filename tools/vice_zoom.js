// Close-up of the 16 Chapter 2 enemies at 3x pixel density. Usage: node vice_zoom.js [page] [out.png]
const {chromium}=require('playwright'),serve=require('./serve');
(async()=>{const {server,url}=await serve();const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720},deviceScaleFactor:3});
await p.addInitScript(()=>localStorage.setItem('starfall-ascent-prefs',JSON.stringify({music:0,sfx:0,tutDone:1,guideSeen:1,tipsSeen:['move','attack','swap','sun','moon','ult']})));
await p.goto(url+(process.argv[2]||''));await p.waitForTimeout(600);await p.evaluate(()=>__sf.fight(['kairos'],{tier:1}));await p.waitForTimeout(900);
const pos=await p.evaluate(()=>{__sf.room().pool=[];for(const e of __sf.en())e.dead=true;const B=__sf.bounds(),pl=__sf.p();pl.x=B[0]+20;pl.y=B[3]-20;pl.iframe=9999;
 const T=['bloomling','tallyfly','sapdrinker','secondhand','rootback','heavyshade','tithe','bwarden','inquisitor','abraxas','overdue','hoarder','sethboss','grove','cainboss','kerr'];window.__z=[];
 return T.map((t,i)=>{const x=B[0]+90+(i%8)*135,y=B[1]+150+Math.floor(i/8)*230;const e=__sf.mk(t,x,y,{instant:true,elite:null});e.spawnT=0;e.spd=0;window.__z.push([e,x,y]);return [x,y];});});
for(let k=0;k<8;k++){await p.evaluate(()=>{for(const [e,x,y] of window.__z){e.x=x;e.y=y;}__sf.p().iframe=9999;__sf.p().hp=999;for(const e of __sf.en())if(!window.__z.some(z=>z[0]===e))e.dead=true;});await p.waitForTimeout(100);}
// map canvas coords to screen: find canvas rect + scale
const m=await p.evaluate(()=>{const H=__sf.hud();return {s:H.scale,ox:H.ox,oy:H.oy};});
await p.screenshot({path:process.argv[3]||'../out/zoom.png',clip:{x:m.ox+pos[0][0]*m.s-60,y:m.oy+pos[0][1]*m.s-80,width:8*135*m.s,height:230*2*m.s-80}});
await b.close();server.close();})();
