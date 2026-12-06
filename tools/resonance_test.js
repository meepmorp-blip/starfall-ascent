// Resonance: past Lv 20, Memories fill R1–R10 (+1% ATK and HP each), Keepsakes count, aura from R3.
const {chromium}=require('playwright'),serve=require('./serve');
const MODE=process.argv[2]||'desk';
(async()=>{const {server,url}=await serve();const b=await chromium.launch();let pass=0,fail=0;const errs=[];
 const ok=(c,m)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+m);};
 const vp=MODE==='phone'?{viewport:{width:844,height:390},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1280,height:720}};
 const p=await b.newPage(vp);p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>localStorage.setItem('starfall-ascent-prefs',JSON.stringify({music:0,sfx:0,tutDone:true,guideSeen:true,tips:false})));
 await p.goto(url);await p.waitForTimeout(700);
 const r=await p.evaluate(()=>{const D=__sfDaily,s=__sf.save(),k=s.chars.kairos;const out={};
   // under Lv 20 nothing changes; the overflow past 20 carries into Resonance
   k.lvl=19;k.xp=0;k.res=0;k.rxp=0;const need=80+19*60;const u=D.xp(['kairos'],need+500)[0];out.carry=[k.lvl,k.res|0,k.rxp|0,u.up];
   const base=D.member('kairos');
   D.xp(['kairos'],1200*3);out.r3=[k.res,k.rxp];const m3=D.member('kairos');out.atkUp=m3.atk/base.atk;out.hpUp=m3.hp/base.hp;
   const u2=D.xp(['kairos'],99999)[0];out.cap=[k.res,k.rxp,u2.rup];
   // Keepsakes work at max level
   const j=s.chars.ines;j.lvl=20;j.xp=0;j.res=0;j.rxp=0;s.keep=3;const kr=__sf.keepUse('ines',2);out.keep=[kr.used,j.rxp,s.keep];
   __sf.persist();return out;});
 ok(r.carry[0]===20&&r.carry[1]===0&&r.carry[2]===500&&r.carry[3],'reaching Lv 20 carries the extra Memories into Resonance ('+r.carry+')');
 ok(r.r3[0]===3&&r.r3[1]===500,'1200 Memories per rank (R'+r.r3[0]+', '+r.r3[1]+' toward the next)');
 ok(Math.abs(r.atkUp-1.03)<0.02&&Math.abs(r.hpUp-1.03)<0.02,'R3 = +3% ATK and HP (×'+r.atkUp.toFixed(3)+', ×'+r.hpUp.toFixed(3)+')');
 ok(r.cap[0]===10&&r.cap[1]===0,'Resonance stops at R10');
 ok(r.keep[0]===2&&r.keep[2]===1&&r.keep[1]>0,'Keepsakes can be used at Lv 20 for Resonance');
 // Builds shows it
 await p.evaluate(()=>__sf.builds());await p.waitForTimeout(300);
 const ui=await p.evaluate(async()=>{const v=[...document.querySelectorAll('.seg.bv-view button')][2];v.click();await new Promise(r=>setTimeout(r,200));
   return {txt:(document.querySelector('.resbox')||{}).innerText||'',tab:[...document.querySelectorAll('.bv-tabs .tab')].map(t=>t.textContent).join('|')};});
 ok(/resonance r10/i.test(ui.txt)&&/golden aura/i.test(ui.txt),'Builds → Level & milestones shows Resonance');
 ok(/R10/.test(ui.tab),'character tabs show the rank ('+ui.tab.replace(/\n/g,' ').slice(0,80)+'…)');
 // aura in battle + result screen
 const fight=await p.evaluate(async()=>{__sf.battle(['kairos'],'rift_earth',0,{tier:1});await new Promise(r=>setTimeout(r,1500));
   for(const m of __sf.team().members)m.def=1;const r=__sf.room();
   for(let i=0;i<300&&__sf.st()==='play';i++){for(const e of __sf.en())if(!e.dead&&e.spawnT<=0){__sf.hit(e,1e7,{src:__sf.p()});break;}r.spawnCd=0;await new Promise(q=>setTimeout(q,40));}
   await new Promise(q=>setTimeout(q,2600));return (document.querySelector('.vr')||{}).innerText||'';});
 ok(/R10/.test(fight),'the result screen shows the rank');
 ok(errs.length===0,'no page errors'+(errs[0]?': '+errs[0]:''));
 console.log('DONE '+pass+'/'+(pass+fail));await b.close();server.close();})();
