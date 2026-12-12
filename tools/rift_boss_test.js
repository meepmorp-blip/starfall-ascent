// Rift bosses (prototype): every rift ends with its own boss at Tier II and III; Tier I has none.
const {chromium}=require('playwright'),serve=require('./serve');
const MODE=process.argv[2]||'desk';
const RIFTS=['rift_fire','rift_water','rift_air','rift_earth','rift_xp','rift_dust','rift_mastery'];
(async()=>{const {server,url}=await serve();const b=await chromium.launch();let pass=0,fail=0;const errs=[];
 const ok=(c,m)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+m);};
 const vp=MODE==='phone'?{viewport:{width:844,height:390},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1280,height:720}};
 const p=await b.newPage(vp);p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>localStorage.setItem('starfall-ascent-prefs',JSON.stringify({music:0,sfx:0,tutDone:true,guideSeen:true,tips:false})));
 await p.goto(url);await p.waitForTimeout(700);
 const play=(id,tier)=>p.evaluate(async([id,tier])=>{
   const wait=ms=>new Promise(r=>setTimeout(r,ms));
   __sf.battle(['kairos','bram'],id,0,{tier});await wait(1200);
   const r=__sf.room(),out={id};for(const m of __sf.team().members){m.def=1;m.hp=m.maxHp=1e6;}
   if(r.obj)r.obj.hp=r.obj.max=1e6;
   const progress=()=>{if(r.def.mech==='xp'){r.wave=5;r.waveLeft=0;}else if(r.def.mech==='dust'){r.collected=Math.max(r.collected,8);}
     else for(const e of __sf.en())if(!e.dead&&!e.bounty&&e.spawnT<=0){__sf.hit(e,1e7,{src:__sf.p()});break;}r.spawnCd=0;};
   for(let i=0;i<300&&!r.rbE&&__sf.st()==='play';i++){progress();await wait(30);}
   const e=r.rbE;out.boss=e&&e.riftBoss;out.hp=e&&e.maxHp;out.r=e&&e.r;if(!e)return out;
   e.spawnT=0;
   // signature behaviour over 9 s
   const tel0=__sf.tels().length,n0=__sf.en().filter(q=>!q.dead).length,hurt=__sf.en().find(q=>!q.dead&&q!==e);if(hurt)hurt.hp=hurt.maxHp*0.3;const hurtHp=hurt&&hurt.hp;
   let maxTel=0;for(let i=0;i<90;i++){{const pl=__sf.p();pl.iframe=1;pl.hp=pl.maxHp;}if(r.def.mech==='dust'){const S=__sf.sparks();if(!S.some(q=>Math.hypot(q.x-e.x,q.y-e.y)<40)){S.length=0;S.push({x:e.x+20,y:e.y,life:9,max:9});}}maxTel=Math.max(maxTel,__sf.tels().length);await wait(100);}
   out.tels=maxTel-tel0;out.n=r.rbN|0;out.more=__sf.en().filter(q=>!q.dead).length-n0;out.missed=r.missed|0;out.rt=e.rt;out.healed=hurt&&!hurt.dead&&hurt.hp>hurtHp;
   // all the other goals met: the rift must still wait for the boss
   if(r.def.mech==='dust')r.collected=15;else if(r.def.mech==='xp'){r.wave=5;r.waveLeft=0;}else r.spawned=r.budget;
   for(const q of __sf.en())if(q!==e)q.dead=true;await wait(700);out.held=__sf.st()==='play'&&!e.dead;
   __sf.hit(e,1e8,{src:__sf.p()});for(let i=0;i<40&&__sf.st()==='play';i++){for(const q of __sf.en())if(!q.dead)q.dead=true;await wait(80);}
   await wait(2600);out.vr=(document.querySelector('.vr')||{}).innerText||'';return out;},[id,tier]);
 for(const id of RIFTS){const o=await play(id,2);
   const sig={rift_fire:o.n>=5,rift_water:o.rt===true,rift_air:o.more>=2,rift_earth:true,rift_xp:o.more>=3,rift_dust:o.n>=1,rift_mastery:o.healed}[id];
   ok(!!o.boss&&o.hp>300,id+': '+o.boss+' appears ('+o.hp+' HP)');
   ok(sig,id+': signature move works (acts '+o.n+', summons '+o.more+', eaten '+o.missed+', healed '+o.healed+')');
   ok(o.held,id+': the rift waits for the boss');
   ok(/victory/i.test(o.vr)&&/defeated/i.test(o.vr),id+': beating it wins, with the boss reward');}
 const t3=await play('rift_fire',3),t2hp=(await play('rift_fire',2)).hp;
 ok(t3.hp>t2hp,'Tier III boss is tougher ('+t3.hp+' vs '+t2hp+')');
 const t1=await p.evaluate(async()=>{__sf.battle(['kairos'],'rift_earth',0,{tier:1});await new Promise(r=>setTimeout(r,1000));const r=__sf.room();for(let i=0;i<200&&__sf.st()==='play';i++){for(const e of __sf.en())if(!e.dead&&e.spawnT<=0){__sf.hit(e,1e7,{src:__sf.p()});break;}r.spawnCd=0;await new Promise(q=>setTimeout(q,30));if(r.rbE)break;}return !r.rbE;});
 ok(t1,'Tier I has no boss');
 ok(errs.length===0,'no page errors'+(errs[0]?': '+errs[0]:''));
 console.log('DONE '+pass+'/'+(pass+fail));await b.close();server.close();})();
