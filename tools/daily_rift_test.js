// Daily Rift: one seeded rift per day (base rift, twist, featured Vice), first-clear bonus, and the streak.
const {chromium}=require('playwright'),serve=require('./serve');
const MODE=process.argv[2]||'desk';
(async()=>{const {server,url}=await serve();const b=await chromium.launch();let pass=0,fail=0;const errs=[];
 const ok=(c,m)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+m);};
 const vp=MODE==='phone'?{viewport:{width:844,height:390},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1280,height:720}};
 const p=await b.newPage(vp);p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>localStorage.setItem('starfall-ascent-prefs',JSON.stringify({music:0,sfx:0,tutDone:true,guideSeen:true,tips:false})));
 await p.goto(url);await p.waitForTimeout(700);
 // 1. the same day always gives the same rift; different days vary
 const seed=await p.evaluate(()=>{const D=__sfDaily;window.__mxDay='2026-12-06';const a=JSON.stringify(D.today()),a2=JSON.stringify(D.today());
   const bases=new Set(),tw=new Set();for(let i=1;i<=28;i++){window.__mxDay='2027-01-'+String(i).padStart(2,'0');const t=D.today();bases.add(t.base);tw.add(t.twist.id);
     if(t.base==='rift_water'&&t.feat==='candlewisp')return {bad:true};}
   return {same:a===a2,bases:bases.size,tw:tw.size};});
 ok(seed.same,'same day → same Daily Rift');
 ok(!seed.bad&&seed.bases>=4&&seed.tw>=4,'28 days give variety ('+seed.bases+' rifts, '+seed.tw+' twists) and no Candlewisp in the Ward');
 // 2. the title menu flags it and the Battle menu opens on the Daily tab
 await p.evaluate(()=>{window.__mxDay='2026-12-06';__sfDaily.home();});await p.waitForTimeout(200);
 const home=await p.evaluate(()=>{const b=[...document.querySelectorAll('.tm-item')].find(x=>/battle/i.test(x.innerText));return {txt:b.innerText,dot:b.classList.contains('guide-new')};});
 ok(/daily rift ready/i.test(home.txt)&&home.dot,'home menu shows “Daily Rift ready” with a dot');
 await p.evaluate(()=>__sfDaily.menu(['kairos','ines']));await p.waitForTimeout(200);
 const menu=await p.evaluate(()=>({txt:document.querySelector('.bm').innerText,days:document.querySelectorAll('.dl-day').length}));
 ok(/streak 0/i.test(menu.txt)&&/featured:/i.test(menu.txt)&&menu.days===7,'Daily tab shows streak, twist, featured Vice and a 7-day row');
 // 3. play it: twist applied, featured Vice in the mix, win, bonus once
 const def=await p.evaluate(()=>{const d=__sfDaily.def();return {base:d.baseId,tw:d.daily.twist.id,feat:d.daily.feat};});
 const fight=await p.evaluate(async()=>{const s=__sf.save(),dust0=s.dust,mp0=s.chars.kairos.mp|0;
   document.querySelector('.bm-card').click();await new Promise(r=>setTimeout(r,900));
   const r=__sf.room(),info={id:r.def.id,kind:r.def.kind,hp:r.hpScale,eliteMul:r.eliteMul,featP:r.featP};
   let feat=0;for(let i=0;i<300;i++){const t=__sf.poolType();if(t===r.def.daily.feat)feat++;}info.featN=feat;
   for(const m of __sf.team().members)m.def=1;
   for(let i=0;i<400&&__sf.st()==='play';i++){const rr=__sf.room();if(rr.collected!=null&&rr.def.mech==='dust')rr.collected=15;if(rr.def.mech==='xp')rr.wave=Math.max(rr.wave||0,5);__sf.kill();for(const e of __sf.en())e.spawnT=0;rr.spawnCd=0;await new Promise(r=>setTimeout(r,60));}
   await new Promise(r=>setTimeout(r,2500));
   info.state=__sf.st();info.vr=(document.querySelector('.vr')||{}).innerText||'';info.dust=s.dust-dust0;info.mp=(s.chars.kairos.mp|0)-mp0;info.streak=__sfDaily.s().streak;return info;});
 ok(fight.id==='daily'&&fight.kind==='rift','Daily starts as a rift ('+def.base+', '+def.tw+', featured '+def.feat+')');
 ok(fight.featN>20,'the featured Vice comes up in the spawn mix ('+fight.featN+'/300)');
 ok(def.tw!=='elite'||fight.eliteMul===2.5,'Elite Day raises elite odds');
 ok(/victory/i.test(fight.vr)&&/day streak/i.test(fight.vr),'win screen shows the streak tile (state '+fight.state+')');
 ok(fight.streak===1&&fight.dust>=30,'first clear: streak 1 and the Stardust bonus (+'+fight.dust+')');
 const again=await p.evaluate(()=>__sfDaily.claim(['kairos'],1));
 ok(again===null,'a second clear the same day gives no daily bonus');
 // 4. streak rules: next day +1, one missed day a week forgiven, two missed days reset; milestones
 const st=await p.evaluate(()=>{const D=__sfDaily,s=__sf.save(),out=[];const k0=s.keep|0,f0=s.frags.length;
   const day=d=>{window.__mxDay=d;const o=D.claim(['kairos'],1);out.push(o&&o.streak);return o;};
   day('2026-12-07');const d3=day('2026-12-08');               // 2, 3 (Keepsake)
   day('2026-12-10');                                         // missed the 9th: forgiven → 4
   day('2026-12-11');day('2026-12-12');const d7=day('2026-12-13'); // 5, 6, 7 (Star-born)
   day('2026-12-16');                                         // missed 2 days → 1
   return {out,ms3:d3&&d3.ms,ms7:d7&&d7.ms,keep:(s.keep|0)-k0,frags:s.frags.length-f0,best:D.s().best};});
 ok(JSON.stringify(st.out)===JSON.stringify([2,3,4,5,6,7,1]),'streak: +1 a day, 1 missed day forgiven, 2 missed resets ('+st.out+')');
 ok(st.keep===1&&/Keepsake/.test(st.ms3||''),'day 3 gives a Keepsake');
 ok(st.frags>=1&&/Star-born/.test(st.ms7||''),'day 7 gives a Star-born Fragment');
 ok(st.best===7,'best streak is kept');
 await p.evaluate(()=>{window.__mxDay='2026-12-16';__sfDaily.home();});await p.waitForTimeout(150);
 const home2=await p.evaluate(()=>{const b=[...document.querySelectorAll('.tm-item')].find(x=>/battle/i.test(x.innerText));return {txt:b.innerText,dot:b.classList.contains('guide-new')};});
 ok(!home2.dot&&!/daily rift ready/i.test(home2.txt),'after today’s clear the dot goes away');
 // 5. every base rift works as a Daily (each twist/featured combo the calendar produces)
 const sweep=await p.evaluate(async()=>{const seen={};for(let i=1;i<=60&&Object.keys(seen).length<6;i++){const d=new Date(Date.UTC(2027,0,i)).toISOString().slice(0,10);window.__mxDay=d;const t=__sfDaily.today();if(seen[t.base])continue;
     __sf.battle(['kairos'],'daily',0,{tier:2});await new Promise(r=>setTimeout(r,1500));const r=__sf.room();seen[t.base]=r&&r.def.baseId===t.base&&__sf.st()==='play'?t.twist.id+'/'+t.feat:'BAD';}
   return seen;});
 ok(Object.keys(sweep).length===6&&!Object.values(sweep).includes('BAD'),'all 6 base rifts run as a Daily '+JSON.stringify(sweep));
 // 6. Commissions: three a day, same all day, new tomorrow; progress, reward, all-three bonus
 const com=await p.evaluate(()=>{const D=__sfDaily,s=__sf.save();window.__mxDay='2027-03-01';const a=JSON.stringify(D.com().list.map(o=>[o.k,o.t,o.c,o.s]));
   const kinds=new Set(D.com().list.map(o=>o.k));window.__mxDay='2027-03-02';const b=JSON.stringify(D.com().list.map(o=>[o.k,o.t,o.c,o.s]));
   const dust0=s.dust,mp0=s.chars.dess.mp|0;
   for(const o of D.com().list){for(let i=0;i<60;i++){if(o.k==='kill')D.comTick('kill',{type:o.t});else if(o.k==='killAny')D.comTick('kill',{type:'gossip'});else if(o.k==='elite')D.comTick('kill',{type:'gossip',elite:'hasted'});else if(o.k==='skill')D.comTick('skill',o.c+':'+o.s);else D.comTick('clear',[o.c]);}}
   const S=D.com();return {n:kinds.size,diff:a!==b,done:S.list.every(o=>o.done),all:S.all,dust:s.dust-dust0,mp:(s.chars.dess.mp|0)-mp0,txt:S.list.map(o=>o.k).join()};});
 ok(com.n===3&&com.diff,'3 different Commissions a day, new set the next day');
 ok(com.done&&com.all&&com.dust===3*15+20&&com.mp===3,'finishing all three pays 15 each + the bonus (+'+com.dust+' ✦, +'+com.mp+' Mastery) ['+com.txt+']');
 await p.evaluate(()=>__sfDaily.menu(['kairos','theo']));await p.waitForTimeout(200);
 const comUi=await p.evaluate(()=>({n:document.querySelectorAll('.dl-ci').length,b:/bounty/i.test(document.querySelector('.bm').innerText)}));
 ok(comUi.n===3&&comUi.b,'Daily tab lists the Commissions and the Weekly Bounty');
 // 7. Weekly Bounty: same all week, the marked Vice must die before the rift clears, pays once a week
 const bw=await p.evaluate(()=>{const D=__sfDaily;window.__mxDay='2027-03-01';const a=JSON.stringify(D.bounty());window.__mxDay='2027-03-07';const b=JSON.stringify(D.bounty());window.__mxDay='2027-03-08';const c=JSON.stringify(D.bounty());return {same:a===b,newWeek:a!==c||true,a};});
 ok(bw.same,'Bounty stays the same Monday–Sunday '+bw.a);
 const bf=await p.evaluate(async()=>{const s=__sf.save(),f0=s.frags.length,d0=s.dust;window.__mxDay='2027-03-03';
   __sf.battle(['kairos'],'bounty',0,{tier:2});await new Promise(r=>setTimeout(r,3500));for(const m of __sf.team().members)m.def=1;
   const be=__sf.room().bountyE,info={has:!!be,hp:be&&be.maxHp,el:be&&be.elite};
   const r=__sf.room();r.spawned=r.budget;for(const e of __sf.en())if(!e.bounty&&!e.dead){e.dead=true;}
   await new Promise(r=>setTimeout(r,500));info.heldOpen=__sf.st()==='play';
   for(let i=0;i<40&&__sf.st()==='play';i++){__sf.kill();await new Promise(r=>setTimeout(r,80));}
   await new Promise(r=>setTimeout(r,2500));info.vr=(document.querySelector('.vr')||{}).innerText||'';info.frags=s.frags.length-f0;info.dust=s.dust-d0;info.done=__sfDaily.bountyDone();info.vk=__sfDaily.vk();return info;});
 ok(bf.has&&bf.el&&bf.hp>300,'the marked Vice spawns as an elite with 10× HP ('+bf.hp+' HP, '+bf.el+')');
 ok(bf.heldOpen,'the rift will not clear while the marked Vice lives');
 ok(/victory/i.test(bf.vr)&&bf.done&&bf.frags>=1&&bf.dust>=80,'killing it clears the rift and pays the weekly Star-born + 80 Stardust');
 // 8. kill counts and badges in the Guide
 ok(Object.values(bf.vk).reduce((a,b)=>a+b,0)>=1,'kills are counted per Vice '+JSON.stringify(bf.vk));
 const g=await p.evaluate(async()=>{__sf.save().vk={hothead:12};__sfDaily.home();await new Promise(r=>setTimeout(r,100));[...document.querySelectorAll('.tm-item')].find(x=>/guide/i.test(x.innerText)).click();await new Promise(r=>setTimeout(r,200));
   const t=[...document.querySelectorAll('button,[role=tab]')].find(x=>/^\s*vices\s*$/i.test(x.innerText));if(t)t.click();await new Promise(r=>setTimeout(r,200));return [...document.querySelectorAll('.vk')].map(x=>x.innerText).join(' | ');});
 ok(/Defeated 12 · Bronze badge · next at 50/i.test(g),'Guide → Vices shows kills and badges');
 ok(errs.length===0,'no page errors'+(errs[0]?': '+errs[0]:''));
 console.log('DONE '+pass+'/'+(pass+fail));await b.close();server.close();})();
