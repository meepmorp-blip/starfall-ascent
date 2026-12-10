// Chapter 2 · Act 1: plays the whole act with the real sequencer and dev hooks. Audio muted.
// Usage: node ch2_act1_test.js [desk|phone] [shots]   (shots: also saves scene screenshots to docs/art/)
const {chromium}=require('playwright'),serve=require('./serve'),fs=require('fs'),path=require('path');
const mode=process.argv[2]||'desk',wantShots=process.argv[3]==='shots';
const VP={desk:{viewport:{width:1280,height:720}},phone:{viewport:{width:844,height:390},hasTouch:true,isMobile:true,deviceScaleFactor:2}}[mode];
(async()=>{const {server,url}=await serve();const b=await chromium.launch();const ctx=await b.newContext(VP);
const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e.stack||e).split('\n').slice(0,2).join(' ')));
const log=[],ok=(c,m)=>log.push((c?'PASS ':'FAIL ')+m);const E=(f,a)=>p.evaluate(f,a);
const artDir=path.join(__dirname,'..','docs','art');
const shot=async n=>{if(!wantShots)return;try{fs.mkdirSync(artDir,{recursive:true});await p.screenshot({path:path.join(artDir,'ch2_'+n+'.png')});}catch(_){}};
const seen=new Set();
async function advance(o={}){for(let i=0;i<(o.max||800);i++){
  const s=await E(()=>({cut:!!__sf.cut(),st:__sf.st(),k:__sf.save().ch2b&&__sf.save().ch2b.k,done:!!(__sf.save().ch2b&&__sf.save().ch2b.done),m:__sf.m()&&__sf.m().M&&__sf.m().M.type,mid:__sf.m()&&__sf.m().id}));
  if(s.done)return s;
  if(s.cut){const tag=(s.k||'').split('#')[0];if(!seen.has(tag)){seen.add(tag);await p.waitForTimeout(400);await shot(tag.replace(/[^A-Za-z0-9]+/g,'_'));}}
  const ch=await p.$$('.cchoice');const vis=[];for(const c of ch)if(await c.isVisible())vis.push(c);
  if(vis.length){await vis[0].click();await p.waitForTimeout(80);continue;}
  if(s.cut){await E(()=>__sf.cutNext());await p.waitForTimeout(12);continue;}
  if(s.st==='dialog'){await p.keyboard.press('Space');await p.waitForTimeout(25);continue;}
  if(s.st==='play'&&s.m)return s;
  const pick3=await p.$('#overlay .pick3');if(pick3)return Object.assign(s,{pick:true});
  const bt=await p.$('#overlay:not([hidden]) [data-primary]');if(bt&&await bt.isVisible()){await bt.click().catch(()=>{});await p.waitForTimeout(90);continue;}
  await p.waitForTimeout(80);}return null;}
const npcAt=id=>E(id=>{const m=__sf.m();const n=m&&m.npcs.find(o=>o.id===id);return n?{x:n.x,y:n.y}:null;},id);
async function talk(id){const n=await npcAt(id);if(!n)return {err:'no '+id};let near=false;
  for(const [dx,dy] of [[-22,6],[22,6],[0,24],[0,-24]]){await E(([n,dx,dy])=>{const pl=__sf.p();pl.x=n.x+dx;pl.y=n.y+dy;},[n,dx,dy]);await p.waitForTimeout(140);if(await E(id=>__sf.m().near&&__sf.m().near.id===id,id)){near=true;break;}}
  if(!near)return {err:'not near '+id};await p.keyboard.down('KeyF');await p.waitForTimeout(60);await p.keyboard.up('KeyF');await p.waitForTimeout(250);
  const lines=[];for(let i=0;i<40&&await E(()=>__sf.st())==='dialog';i++){lines.push(await E(()=>(document.querySelector('.say')||{}).textContent||''));await p.keyboard.press('Space');await p.waitForTimeout(60);}
  return {lines};}
const winFight=async()=>{for(let i=0;i<30&&await E(()=>__sf.st())==='play';i++){await E(()=>__sf.win());await p.waitForTimeout(400);}await p.waitForTimeout(1500);};
try{
await p.goto(url);await E(()=>{localStorage.clear();localStorage.setItem('starfall-ascent-prefs',JSON.stringify({music:0,sfx:0,tutDone:1,guideSeen:1,tipsSeen:['move','attack','swap','sun','moon','ult']}));});await p.reload();await p.waitForTimeout(500);
ok(await E(()=>__sf.ch2open())===false,'Chapter 2 is locked on a fresh save');
// a finished Chapter 1 save
const ch1={i:0,k:null,done:true,roster:['kairos','ines','bram','noemi','theo','cass','dess'],met:['kairos','ines','bram','noemi','theo','lucan','cass','dess'],flags:{c_earnest:true},rev:2};
await E(c=>{const s=__sf.save();s.ch1Clears=1;s.ch1b=c;localStorage.setItem('starfall-ascent-save',JSON.stringify(s));},ch1);await p.reload();await p.waitForTimeout(600);
ok(await E(()=>__sf.ch2open())===true,'Chapter 2 unlocks after Chapter 1 is complete');
await E(()=>__sf.ch1menu());await p.waitForTimeout(300);
const items=await E(()=>[...document.querySelectorAll('#overlay .tm-l')].map(e=>e.textContent));ok(items.includes('Chapter 2 · Act 1'),'the Chapter 1 menu shows a Chapter 2 entry ('+items.join(' | ')+')');
await shot('menu');
const ch1Before=await E(()=>JSON.stringify(__sf.save().ch1b));
await E(()=>__sf.ch2(true));await p.waitForTimeout(600);
let s=await advance();ok(s&&s.mid==='c2_lines','cold open and Scene 1 lead to the re-registration line ('+(s&&s.mid)+')');
await shot('lines');
let r=await talk('cass');ok(r.lines&&/whole line first/.test(r.lines.join(' ')),'Cassie waits until you have walked the line');
r=await talk('mother');ok(r.lines&&/Bram’s hands/.test(r.lines.join(' ')),'Bram’s mother is seeded in the line (hint only)');
await talk('cups');await talk('boy');await talk('clerk');
r=await talk('cass');await p.waitForTimeout(1700);
s=await advance();ok(s&&s.mid==='c2_raid'&&s.m==='stealth','Naomi’s proof → the barrel raid stealth ('+(s&&s.mid)+')');
ok(await E(()=>__sf.seq().flags.c2_mother===true),'the mother flag is set');
await shot('raid');
await E(()=>{const m=__sf.m(),pl=__sf.p();pl.x=m.exit.x;pl.y=m.exit.y;});await p.waitForTimeout(1800);
s=await advance();ok(s&&s.mid==='c2_raid_fight','the bell rings → the yard fight ('+(s&&s.mid)+')');
const party=await E(()=>__sf.team().members.map(m=>m.id));ok(party.includes('dess')&&party.includes('cass'),'Dess and Cassie fight in the yard ('+party.join(',')+')');
for(let i=0;i<40;i++){if(await E(()=>!!(__sf.m().foeE&&__sf.m().foeE[0])))break;await E(()=>__sf.kill());await p.waitForTimeout(250);}
const inq=await E(()=>{const f=__sf.m().foeE;return f&&f[0]&&f[0].type;});ok(inq==='inquisitor','the Gilded Inquisitor joins the yard fight ('+inq+')');
await shot('raid_fight');
const stuck=await E(()=>{__sf.m().spawned=999;for(const e of __sf.en())if(!e.dead&&e.type!=='inquisitor')e.dead=true;return 1;});
await p.waitForTimeout(300);
await winFight();
s=await advance();ok(s&&(s.pick||s.mid==='c2_tunnel'),'Marr takes Dess; the plan; Moth → the tunnel team pick');
const k=await E(()=>__sf.save().ch2b);ok(k.roster.includes('moth')&&!k.roster.includes('dess'),'Moth joins the party; Dess does not ('+k.roster.join(',')+')');
ok(/Scene 4/.test(k.k),'saved at Scene 4 ('+k.k+')');
const pool=await E(()=>[...document.querySelectorAll('#overlay .pick3 .slot .nm')].map(e=>e.textContent));ok(pool.some(t=>/Moth/.test(t)),'the tunnel pick offers Moth ('+pool.join(',')+')');
await p.locator('#overlay [data-primary]').click();await p.waitForTimeout(1500);
const party2=await E(()=>__sf.team().members.map(m=>m.id));ok(party2.includes('moth'),'Moth is playable in the tunnel ('+party2.join(',')+')');
const tset=new Set();for(let i=0;i<14;i++){for(const x of await E(()=>__sf.en().map(e=>e.type)))tset.add(x);await E(()=>__sf.kill());await p.waitForTimeout(500);}
const pool2=[...tset];ok(pool2.some(t=>t==='secondhand'||t==='bwarden'),'Second Hands / Border Wardens appear in the tunnel ('+pool2.join(',')+')');
await shot('tunnel');
await winFight();
s=await advance();ok(s&&s.done,'Act 1 ends: ch2b is done');
const sv=await E(()=>__sf.save());ok(sv.ch2Clears===1,'first clear counted');
ok(JSON.stringify(sv.ch1b)===ch1Before,'Chapter 1 save is untouched by Chapter 2');
ok(await E(()=>__sf.ch2recap().every(x=>x[1])),'every Chapter 2 scene has a recap line');
// resume mid-chapter
await E(()=>{const s=__sf.save();s.ch2b={i:0,k:'Scene 3#0',roster:['kairos','theo','cass'],met:['kairos'],flags:{}};});await E(()=>__sf.ch2(false));await p.waitForTimeout(500);
ok(await E(()=>__sf.seq().i===__sf.ch2seq().findIndex(x=>x.sc&&x.sc.startsWith('Scene 3'))),'a saved key resumes at its scene');
ok(errs.length===0,'no page errors ('+errs.slice(0,2).join(' | ')+')');
}catch(e){log.push('CRASH '+String(e.stack||e).split('\n').slice(0,3).join(' '));}
console.log(log.join('\n'));await b.close();server.close();console.log('DONE');})();
