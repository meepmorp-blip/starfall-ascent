// Chapter 2 art sheet: the 6 new characters (front, side, back, 4 idle-action frames) and the 16 Chapter 2 enemies
// (normal / wind-up tell / hurt). Usage: node art_ch2.js <tag> [page]   → docs/art/ch2_art_<tag>_cast.png and _vices.png
const {chromium}=require('playwright'),serve=require('./serve'),fs=require('fs'),path=require('path');
const tag=process.argv[2]||'now',page=process.argv[3]||'';
const outDir=path.join(__dirname,'..','docs','art');fs.mkdirSync(outDir,{recursive:true});
(async()=>{const {server,url}=await serve();const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.addInitScript(()=>localStorage.setItem('starfall-ascent-prefs',JSON.stringify({music:0,sfx:0,tutDone:1,guideSeen:1,tipsSeen:['move','attack','swap','sun','moon','ult']})));
await p.goto(url+page);await p.waitForTimeout(700);
const backs=await p.evaluate(()=>Object.fromEntries(['zoe','nia','moth','basil','seth','cain'].map(id=>[id,__sf.charPng(id,{dir:'up',unarmed:1},150)])));
const cast=await p.evaluate(async backs=>{const ids=['zoe','nia','moth','basil','seth','cain'],S=150,cols=7;const c=document.createElement('canvas');c.width=S*cols;c.height=S*ids.length;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
  g.fillStyle='#2A2438';g.fillRect(0,0,c.width,c.height);
  const A=__sf.idleAct;
  ids.forEach((id,r)=>{
    ['down','side'].forEach((dir,i)=>{g.save();g.translate(i*S,r*S);__sf.idle(g,id,S/2,S*0.72,{scale:3.6,t:0,seed:0,actF:999,dir:dir==='side'?undefined:dir});g.restore();});
    const n=A[id]?A[id].n:0;[0.2,0.45,0.65,0.85].forEach((k,i)=>{g.save();g.translate((3+i)*S,r*S);__sf.idle(g,id,S/2,S*0.72,{scale:3.6,t:0,seed:0,actF:n?Math.floor(n*k):999});g.restore();});});
  for(let r=0;r<ids.length;r++){const im=new Image();im.src=backs[ids[r]];await im.decode();g.drawImage(im,2*S,r*S-S*0.05);}
  g.fillStyle='#E8E2D4';g.font='11px sans-serif';['front','side','back','idle 1','idle 2','idle 3','idle 4'].forEach((t,i)=>g.fillText(t,i*S+6,12));
  return c.toDataURL();},backs);
fs.writeFileSync(path.join(outDir,'ch2_art_'+tag+'_cast.png'),Buffer.from(cast.split(',')[1],'base64'));
// enemies, in a real fight: three rows (normal · tell · hurt), frozen in place
await p.evaluate(()=>{__sf.fight(['kairos'],{tier:1});});await p.waitForTimeout(900);
await p.evaluate(()=>{const R=__sf.room();R.pool=[];const B=__sf.bounds(),pl=__sf.p();pl.x=B[0]+30;pl.y=B[3]-20;pl.iframe=9999;
  for(const e of __sf.en())e.dead=true;
  const types=['bloomling','tallyfly','sapdrinker','secondhand','rootback','heavyshade','tithe','bwarden','inquisitor','abraxas','overdue','hoarder','sethboss','grove','cainboss','kerr'];
  const W=B[2]-B[0],H=B[3]-B[1];window.__artE=[];
  types.forEach((t,i)=>{for(let row=0;row<3;row++){const x=B[0]+W*(0.06+(i%8)*0.125),y=B[1]+H*(0.12+Math.floor(i/8)*0.47+row*0.14);
    const e=__sf.mk(t,x,y,{instant:true,elite:null});e.spawnT=0;e.spd=0;e.x=x;e.y=y;e.artRow=row;e.ax=x;e.ay=y;
    if(row===2){e.hp=e.maxHp*0.2;}window.__artE.push(e);}});
  for(const e of __sf.en())if(!window.__artE.includes(e))e.dead=true;});
for(let k=0;k<6;k++){await p.evaluate(()=>{const tl=__sf.tels();for(const e of window.__artE){e.x=e.ax;e.y=e.ay;e.spd=0;if(e.artRow===1&&!tl.some(z=>z.src===e))tl.push({x:e.x,y:e.y+26,r:14,t:0.5,dur:99,dmg:0,src:e});if(e.artRow===2)e.flash=0;}__sf.p().iframe=9999;__sf.p().hp=__sf.p().maxHp;});await p.waitForTimeout(120);}
await p.screenshot({path:path.join(outDir,'ch2_art_'+tag+'_vices.png')});
console.log('saved ch2_art_'+tag+'_cast.png and _vices.png'+(errs.length?' · errors: '+errs.slice(0,2).join(' | '):''));
await b.close();server.close();})();
