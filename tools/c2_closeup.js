// Big close-up of the 6 Chapter 2 characters: front, side (armed), side walking, back, and battle poses. Usage: node c2_closeup.js out.png
const {chromium}=require('playwright'),serve=require('./serve'),fs=require('fs');
(async()=>{const {server,url}=await serve();const b=await chromium.launch();const p=await b.newPage();await p.goto(url);await p.waitForTimeout(600);
const d=await p.evaluate(()=>{const ids=['zoe','nia','moth','basil','seth','cain'],S=170,cols=7;const c=document.createElement('canvas');c.width=S*cols;c.height=S*ids.length;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.fillStyle='#8FA878';g.fillRect(0,0,c.width,c.height);
  const cell=[['front',{dir:'down',t:0}],['side',{t:0}],['walk',{t:0.25,moving:1}],['walk2',{t:0.55,moving:1}],['back',{dir:'up',t:0}],['unarmed',{t:0,unarmed:1}],['walk3',{t:0.4,moving:1,unarmed:1}]];
  ids.forEach((id,r)=>cell.forEach(([n,o],i)=>{const im=new Image();}));
  const jobs=[];ids.forEach((id,r)=>cell.forEach(([n,o],i)=>jobs.push([id,r,i,n,o])));
  return Promise.all(jobs.map(([id,r,i,n,o])=>new Promise(res=>{const im=new Image();im.onload=()=>{g.drawImage(im,i*S,r*S);res();};im.src=__sf.charPng(id,o,S);}))).then(()=>{g.fillStyle='#14101A';g.font='bold 12px sans-serif';cell.forEach(([n],i)=>g.fillText(n,i*S+6,14));return c.toDataURL();});});
fs.writeFileSync(process.argv[2]||'../out/c2_closeup.png',Buffer.from(d.split(',')[1],'base64'));await b.close();server.close();})();
