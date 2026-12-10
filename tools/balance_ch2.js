// Chapter 2 balance bot. Plays fights in GAME time (fixed 1/60 steps via __sf.tickN, the real-time loop is paused).
// Smarter than the old bot: keeps each character's range, dodges telegraphs and bullets, follows a rotation
// (one on-field main DPS; subs swap in for their skills and swap out), casts Ultimates when Pneuma is full.
// Logs damage per character, on-field uptime, downs and Ultimate count. Audio is muted.
// Usage: node balance_ch2.js [dummy|waves|bosses|all] [--lvl 20] [--secs 60] [--teams "a+b+c,d+e+f"] [--json out/balance_ch2.json]
const {chromium}=require('playwright'),serve=require('./serve'),fs=require('fs'),path=require('path');
const args=process.argv.slice(2);const opt=k=>{const i=args.indexOf('--'+k);return i>=0?args[i+1]:null;};
const MODE=args[0]&&!args[0].startsWith('--')?args[0]:'dummy',LVL=+(opt('lvl')||20),SECS=+(opt('secs')||60);
const DEF_TEAMS=['kairos+dess+noemi','lucan+moth+seth','cain+moth+seth','cain+seth+basil','nia+zoe+basil','nia+cass+basil','kairos+zoe+seth','kairos+moth+basil','cass+zoe+basil',
  'kairos','zoe','nia','moth','basil','seth','cain','cass'];
const TEAMS=(opt('teams')?opt('teams').split(','):DEF_TEAMS).map(s=>s.split('+'));
const SNAP='_bal_'+(process.env.SF_PORT||'x')+'.html';fs.copyFileSync(path.join(__dirname,'..','index.html'),path.join(__dirname,'..','out',SNAP));
(async()=>{const {server,url:u0}=await serve();const url=u0+'out/'+SNAP;const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:720}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{localStorage.setItem('starfall-ascent-prefs',JSON.stringify({music:0,sfx:0,tutDone:1,guideSeen:1,tipsSeen:['move','attack','swap','sun','moon','ult']}));
  const r=window.requestAnimationFrame.bind(window);window.__rafHold=false;window.requestAnimationFrame=f=>window.__rafHold?0:r(f);});
const installBot=()=>{
  // preferred distance per character (melee ≈ 40)
  const RANGE={ines:360,lucan:340,theo:280,noemi:240,dess:200,cass:120,zoe:300,nia:240,moth:60,basil:200,seth:160,cain:44,kairos:44,bram:44};
  // rotation: subs (in-and-out) and how long they stay on field after casting
  // when to hold instead of tap (CHAR_HOW rotations); default: every 6th attack
  const HOLD_WHEN={nia:p=>(p.jars||[]).length>=2||(p.ftT>0&&(p.jars||[]).length>0)};
  const MAINS=['kairos','cain','nia','lucan','zoe','cass','ines','bram','dess','noemi','theo','moth','basil','seth'];
  window.__bot={step(dt){const B=this,g=__sf;if(g.st()!=='play')return;const pl=g.p(),tm=g.team();if(!pl||!tm)return;
    const kit=g.kit(),live=g.en().filter(e=>!e.dead&&!(e.spawnT>0));const bs=g.boss&&g.boss();if(bs&&!bs.dead&&!live.includes(bs))live.push(bs);
    B.up[pl.id]=(B.up[pl.id]||0)+dt;B.t+=dt;
    let t=null,bd=1e9;for(const e of live){const d=Math.hypot(e.x-pl.x,e.y-pl.y)-(e.elite||e.boss2?60:0);if(d<bd){bd=d;t=e;}}
    let mx=0,my=0;
    for(const z of g.tels()){const d=Math.hypot(pl.x-z.x,pl.y-z.y);if(d<(z.r||40)+pl.r+8){mx+=(pl.x-z.x)/(d||1)*3;my+=(pl.y-z.y)/(d||1)*3;}}
    for(const q of (g.bul()||[])){const dx=pl.x-q.x,dy=pl.y-q.y,d=Math.hypot(dx,dy);if(d>70||d<1)continue;const v=Math.hypot(q.vx||0,q.vy||0)||1;if(((q.vx||0)*dx+(q.vy||0)*dy)/v/d<0.7)continue;
      const px=-(q.vy||0)/v,py=(q.vx||0)/v,s=(px*dx+py*dy)>=0?1:-1;mx+=px*s*3;my+=py*s*3;}
    const zs=g.zones&&g.zones()||[];for(const z of zs)if(z.halt&&Math.hypot(pl.x-z.x,pl.y-z.y)<(z.r||60)+10){mx+=(pl.x-z.x);my+=(pl.y-z.y);}
    const main=B.main;const onMain=pl.id===main;
    if(t){const want=RANGE[pl.id]||44,dx=t.x-pl.x,dy=t.y-pl.y,d=Math.hypot(dx,dy)||1;
      if(d>want+10){mx+=dx/d;my+=dy/d;}else if(d<want*0.6&&want>90){mx-=dx/d;my-=dy/d;}
      pl.fx=dx/d;pl.fy=dy/d;
      if(pl.atkCd<=0&&!pl.dash&&d<want+60){B.tap=(B.tap||0)+1;const HW=HOLD_WHEN[pl.id];if(kit.hold&&(HW?HW(pl):B.tap%6===5))kit.hold(pl);else kit.tap(pl);}
      if(d<300){if(pl.cd.sun<=0){g.cast('sun');}if(pl.cd.moon<=0){g.cast('moon');}}
      if(tm.pn>=tm.maxPn&&!(pl.ultT>0)){if(onMain||B.anyUlt){const u0=tm.pn;g.cast('ult');if(tm.pn<u0)B.ult[pl.id]=(B.ult[pl.id]||0)+1;}}}
    const m=Math.hypot(mx,my);if(m>0.01){const sp=pl.speed||150;pl.x=Math.max(g.bounds()[0]+14,Math.min(g.bounds()[2]-14,pl.x+mx/m*sp*dt));pl.y=Math.max(g.bounds()[1]+14,Math.min(g.bounds()[3]-14,pl.y+my/m*sp*dt));pl.moving=1;}
    // rotation
    B.onT+=dt;if(tm.swapCd>0)return;
    const idx=id=>tm.members.findIndex(x=>x.id===id&&!x.down);
    if(!onMain){const stay=pl.id==='seth'?3.5:B.subStay;if(B.onT>stay||(pl.id!=='seth'&&pl.cd.sun>0&&pl.cd.moon>0&&B.onT>0.8)){const i=idx(main);if(i>=0){g.swapTo(i);B.onT=0;}}return;}
    if(B.onT<2.5)return;
    for(const mm of tm.members){if(mm.id===main||mm.down)continue;if((mm.cd.sun<=0||mm.cd.moon<=0)||(tm.pn>=tm.maxPn&&B.ultSub===mm.id)){const i=idx(mm.id);if(i>=0){g.swapTo(i);B.onT=0;B.swaps++;}break;}}
    if(pl.down||pl.hp<=0){for(let i=0;i<tm.members.length;i++)if(!tm.members[i].down){g.swapTo(i);break;}}
  }};
  window.__pickMain=party=>MAINS.find(id=>party.includes(id))||party[0];
};
const run=(party,kind,id)=>p.evaluate(async([party,kind,id,LVL,SECS])=>{const g=__sf;const sv=g.save();for(const c of party)if(sv.chars[c])sv.chars[c].lvl=LVL;
  window.__rafHold=false;
  if(kind==='dummy'){g.fight(party,{tier:1});}else g.riftFight(id,party,{tier:3});
  await new Promise(r=>setTimeout(r,600));window.__rafHold=true;await new Promise(r=>setTimeout(r,60));
  const B=Object.assign(window.__bot,{t:0,up:{},ult:{},onT:0,swaps:0,tap:0,main:window.__pickMain(party),subStay:2.2,anyUlt:party.length===1});
  const order=g.team().members.map(m=>m.id);const mi=order.indexOf(B.main);if(mi>0)g.swapTo(mi);
  if(kind==='dummy'){g.room().pool=[];const R=g.room();R.noSpawn=1;for(const e of g.en())e.dead=true;const d=g.mk('deadline',(g.bounds()[0]+g.bounds()[2])/2,(g.bounds()[1]+g.bounds()[3])/2,{instant:true,elite:null});d.dummy=true;d.spawnT=0;d.hp=d.maxHp=99999;}
  window.__dmg={};const dt=1/60;let downs=0,minHp=1,minBy={};const lim=kind==='dummy'?SECS:300;
  while(B.t<lim){g.tickN(1,dt);B.step(dt);
    if(kind==='dummy'){for(const e of g.en())if(!e.dead&&!e.dummy)e.dead=true;}
    const tm=g.team();if(!tm)break;const dn=tm.members.filter(m=>m.down).length;downs=Math.max(downs,dn);for(const m of tm.members){const f=m.hp/m.maxHp;minBy[m.id]=Math.min(minBy[m.id]??1,f);}minHp=Math.min(minHp,...tm.members.map(m=>m.hp/m.maxHp));
    if(g.st()!=='play'&&kind!=='dummy')break;if(kind==='dummy'&&g.st()!=='play')break;}
  const st=g.st(),won=kind==='dummy'?null:(st!=='play'&&downs<g.team().members.length);
  const dmg=Object.assign({},window.__dmg),tot=Object.values(dmg).reduce((a,v)=>a+v,0);
  window.__rafHold=false;
  return {party:party.join('+'),kind,id,t:+B.t.toFixed(1),dps:Math.round(tot/B.t),by:Object.fromEntries(Object.entries(dmg).map(([k,v])=>[k,Math.round(v/B.t)])),up:Object.fromEntries(Object.entries(B.up).map(([k,v])=>[k,Math.round(v/B.t*100)])),ult:B.ult,downs,minHp:Math.round(minHp*100),minBy:Object.fromEntries(Object.entries(minBy).map(([k,v])=>[k,Math.round(v*100)])),won,end:st};
},[party,kind,id,LVL,SECS]);
const reset=async()=>{await p.goto(url);await p.waitForTimeout(700);};
const out=[];
const kinds=MODE==='all'?['dummy','waves']:MODE==='bosses'||MODE==='waves'?['waves']:['dummy'];
for(const k of kinds)for(const party of TEAMS){const ids=k==='dummy'?[null]:['rift_border','rift_jungle','rift_pleroma'];
  for(const id of ids){await reset();await p.evaluate(installBot);
    let r;try{r=await run(party,k,id);}catch(e){r={party:party.join('+'),kind:k,id,err:String(e).slice(0,160)};}
    out.push(r);console.log(JSON.stringify(r));}}
const J=opt('json')||path.join(__dirname,'..','out','balance_ch2_'+MODE+'.json');fs.mkdirSync(path.dirname(J),{recursive:true});fs.writeFileSync(J,JSON.stringify(out,null,1));
if(errs.length)console.log('page errors:',errs.slice(0,3).join(' | '));
await b.close();server.close();console.log('DONE');
})();
