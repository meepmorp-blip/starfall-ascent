// Big idle strip for image-sprite characters: the card idle at several moments. Usage: node idle_strip.js out.png id...
const {chromium}=require('playwright'),serve=require('./serve'),fs=require('fs');
const out=process.argv[2],ids=process.argv.slice(3);
(async()=>{const {server,url}=await serve();const b=await chromium.launch();const p=await b.newPage();await p.goto(url);await p.waitForTimeout(1500);
const d=await p.evaluate(ids=>{const ts=[0.2,0.5,0.75,1.5,2.4,3.3],W=220,H=300;const c=document.createElement('canvas');c.width=W*ts.length;c.height=H*ids.length;const g=c.getContext('2d');g.fillStyle='#232a36';g.fillRect(0,0,c.width,c.height);
  ids.forEach((id,r)=>ts.forEach((t,i)=>{g.save();g.translate(i*W,r*H);__sf.idle(g,id,W/2,H*0.8,{scale:6,t,seed:0});g.restore();g.fillStyle='#ccc';g.font='12px sans-serif';g.fillText('t='+t,i*W+6,r*H+14);}));return c.toDataURL();},ids);
fs.writeFileSync(out,Buffer.from(d.split(',')[1],'base64'));await b.close();server.close();})();
