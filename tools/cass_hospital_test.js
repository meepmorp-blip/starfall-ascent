// St. Lucia's defense (story): 60 s, a tougher ward, no Vices from the top edge behind the beds.
// Cassie's Old Chapel fight: the Hoarder boss (fair in Meridian, hard in Battle → Trials).
const {chromium}=require('playwright'),serve=require('./serve');
const MODE=process.argv[2]||'desk';
(async()=>{const {server,url}=await serve();const b=await chromium.launch();let pass=0,fail=0;const errs=[];
 const ok=(c,m)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+m);};
 const vp=MODE==='phone'?{viewport:{width:844,height:390},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1280,height:720}};
 const p=await b.newPage(vp);p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>localStorage.setItem('starfall-ascent-prefs',JSON.stringify({music:0,sfx:0,tutDone:true,guideSeen:true,tips:false})));
 await p.goto(url);await p.waitForTimeout(700);
 // 1. St. Lucia's
 await p.evaluate(()=>{__sf.mission('lucia',['kairos','noemi','theo']);});await p.waitForTimeout(1500);
 const L=await p.evaluate(async()=>{const m=__sf.m(),[AX0,AY0,AX1,AY1]=__sf.bounds(),yMin=AY0+(AY1-AY0)*0.45;const out={timer:m.timer,dur:m.M.dur,back:0,n:0};
   for(const mm of __sf.team().members){mm.def=1;}const seen=new Set();
   for(let i=0;i<60;i++){for(const e of __sf.en()){if(seen.has(e))continue;seen.add(e);out.n++;if(e.y<yMin-1)out.back++;}m.spawnCd=0;__sf.kill();await new Promise(r=>setTimeout(r,50));}
   // ward drain: one Vice parked on the ward for 4 s
   for(const e of __sf.en())e.dead=true;m.spawnCd=999;const o=m.obj;o.hp=100;const e=__sf.mk('gossip',o.x,o.y,{instant:true,elite:null});Object.assign(e,{spawnT:0,spd:0,hp:1e5,maxHp:1e5});e.x=o.x;e.y=o.y;
   const t0=performance.now();await new Promise(r=>setTimeout(r,4000));const secs=(performance.now()-t0)/1000;out.drain=(100-o.hp)/secs;e.dead=true;
   m.timer=0.5;await new Promise(r=>setTimeout(r,2500));out.st=__sf.st();out.res=window.__mres;return out;});
 ok(L.dur===60&&L.timer<=60.5,'hold time is 60 s ('+L.dur+')');
 ok(L.n>=8&&L.back===0,'no Vice comes in from the top behind the beds ('+L.n+' spawns, '+L.back+' from the back)');
 ok(L.drain<3.6&&L.drain>2.4,'the ward takes damage 1.6× slower ('+L.drain.toFixed(2)+'%/s, was 5)');
 ok(L.res===true||L.st!=='play','holding to the end wins ('+L.res+')');
 // 2. Cassie's Old Chapel fight (Meridian / story)
 const S=await p.evaluate(async()=>{window.__mres=undefined;__sf.mission(__sfDaily.cassFight(),['cass','kairos']);await new Promise(r=>setTimeout(r,1500));
   const m=__sf.m(),M=m.M,out={kills:M.kills,max:M.max};for(const mm of __sf.team().members)mm.def=1;
   const killN=async n=>{for(let i=0;i<200&&__sf.p().id&&(m.bossE?0:1)&&__sf.st()==='play';i++){const got=__sf.save()&&0;let k=0;for(const e of __sf.en())if(!e.dead&&!e.bounty&&e.spawnT<=0){__sf.hit(e,1e6,{src:__sf.p()});break;}m.spawnCd=0;await new Promise(r=>setTimeout(r,40));if(m.bossE)break;}};
   await killN();const be=m.bossE;out.boss=!!be;out.bossHp=be&&be.maxHp;out.trait=be&&be.elite;
   // finish the rest but leave the Hoarder alive
   for(let i=0;i<300&&__sf.st()==='play';i++){for(const e of __sf.en())if(!e.dead&&!e.bounty&&e.spawnT<=0){__sf.hit(e,1e6,{src:__sf.p()});break;}m.spawnCd=0;await new Promise(r=>setTimeout(r,30));}
   out.heldOpen=__sf.st()==='play'&&!be.dead;
   __sf.hit(be,1e7,{src:__sf.p()});await new Promise(r=>setTimeout(r,2800));out.res=window.__mres;return out;});
 ok(S.kills===14&&S.max===4,'Meridian fight: 14 Vices, up to 4 at once');
 ok(S.boss&&S.trait==='shielded'&&S.bossHp>200,'the Hoarder drops in (shielded, '+S.bossHp+' HP)');
 ok(S.heldOpen,'the fight does not end while the Hoarder lives');
 ok(S.res===true,'beating the Hoarder wins the fight');
 // 3. Hard version in Battle → Trials
 await p.evaluate(()=>__sf.party());await p.waitForTimeout(300);
 const T=await p.evaluate(async()=>{let start=[...document.querySelectorAll('button')].find(x=>/continue|start|choose|where/i.test(x.innerText)&&x.offsetParent);if(start)start.click();await new Promise(r=>setTimeout(r,300));
   const tr=[...document.querySelectorAll('.seg button')].find(x=>/^\s*trials\s*$/i.test(x.innerText));if(tr)tr.click();await new Promise(r=>setTimeout(r,300));
   const card=[...document.querySelectorAll('.bm-card')].find(x=>/hoarder/i.test(x.innerText));if(!card)return {card:false};const txt=card.innerText;card.click();await new Promise(r=>setTimeout(r,1500));
   const m=__sf.m();for(const mm of __sf.team().members)mm.def=1;const out={card:true,txt,kills:m&&m.M.kills,max:m&&m.M.max};
   for(let i=0;i<400&&__sf.st()==='play'&&!m.bossE;i++){for(const e of __sf.en())if(!e.dead&&!e.bounty&&e.spawnT<=0){__sf.hit(e,1e6,{src:__sf.p()});break;}m.spawnCd=0;await new Promise(r=>setTimeout(r,30));}
   const be=m.bossE;out.trait=be&&be.elite;out.hp=be&&be.maxHp;out.at=__sf.save()&&m.M.boss.at;
   const d0=__sf.save().dust;for(let i=0;i<400&&__sf.st()==='play';i++){for(const e of __sf.en())if(!e.dead&&e.spawnT<=0){__sf.hit(e,1e7,{src:__sf.p()});break;}m.spawnCd=0;await new Promise(r=>setTimeout(r,30));}
   await new Promise(r=>setTimeout(r,2800));out.dust=__sf.save().dust-d0;out.back=/trials/i.test((document.querySelector('.select')||{}).innerText||'');return out;});
 ok(T.card,'Battle → Trials lists the hard Hoarder trial');
 ok(T.kills===20&&T.max===6&&T.at===12,'hard: 20 Vices, up to 6 at once, Hoarder after 12');
 ok(T.trait==='hasted'&&T.hp>S.bossHp*1.5,'hard Hoarder: hasted, much tougher ('+T.hp+' HP vs '+S.bossHp+')');
 ok(T.dust>=60&&T.back,'first clear pays and returns to Trials (+'+T.dust+' ✦)');
 ok(errs.length===0,'no page errors'+(errs[0]?': '+errs[0]:''));
 console.log('DONE '+pass+'/'+(pass+fail));await b.close();server.close();})();
