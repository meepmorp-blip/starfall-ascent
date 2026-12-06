// QoL batch: Settings on the home menu, Commissions in Pause and on the Battle item, phone Builds tabs show Lv,
// readable Daily date, Equip best, boss practice, shuffled puzzle answers, and a gentler First Fight.
const {chromium}=require('playwright'),serve=require('./serve');
const MODE=process.argv[2]||'desk';
(async()=>{const {server,url}=await serve();const b=await chromium.launch();let pass=0,fail=0;const errs=[];
 const ok=(c,m)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+m);};
 const vp=MODE==='phone'?{viewport:{width:844,height:390},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1280,height:720}};
 const p=await b.newPage(vp);p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>localStorage.setItem('starfall-ascent-prefs',JSON.stringify({music:0,sfx:0,tutDone:true,guideSeen:true,tips:false})));
 await p.goto(url);await p.waitForTimeout(700);
 const wait=ms=>p.waitForTimeout(ms);
 // 1. Settings from the home menu
 const st=await p.evaluate(async()=>{__sfDaily.home();await new Promise(r=>setTimeout(r,150));const items=[...document.querySelectorAll('.tm-item')];const s=items.find(x=>/settings/i.test(x.textContent));const bat=items.find(x=>/battle/i.test(x.textContent));
   if(!s)return {s:false};s.click();await new Promise(r=>setTimeout(r,200));const tg=document.getElementById('opt-nums');const before=tg&&tg.getAttribute('aria-pressed');tg&&tg.click();
   const after=tg&&tg.getAttribute('aria-pressed'),saved=JSON.parse(localStorage.getItem('starfall-ascent-prefs')).nums;
   return {s:true,sliders:document.querySelectorAll('.settings input[type=range]').length,toggled:before!==after,saved:String(saved)===after,bat:bat&&bat.textContent};});
 ok(st.s&&st.sliders===2,'home menu has Settings with music and sound sliders');
 ok(st.toggled&&st.saved,'a Settings toggle changes and is saved');
 ok(/commissions 0\/3/i.test(st.bat||''),'Battle item shows Commissions progress ('+(st.bat||'').replace(/\s+/g,' ')+')');
 // 2. Commissions in Pause
 const pz=await p.evaluate(async()=>{__sf.battle(['kairos'],'rift_earth',0,{tier:1});await new Promise(r=>setTimeout(r,1500));document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape'}));window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',code:'Escape'}));await new Promise(r=>setTimeout(r,400));
   return {n:document.querySelectorAll('.pz .pz-com .dl-ci').length,set:!!document.querySelector('.pz .settings')};});
 ok(pz.n===3&&pz.set,'Pause shows Settings and today’s 3 Commissions');
 // 3. Daily date
 const dt=await p.evaluate(async()=>{window.__mxDay='2026-12-08';__sfDaily.menu(['kairos']);await new Promise(r=>setTimeout(r,200));return document.querySelector('.dl-badges').textContent;});
 ok(/Dec 8/.test(dt)&&!/2026-12-08/.test(dt),'Daily shows “Dec 8”, not 2026-12-08');
 // 4. Boss practice
 const bp=await p.evaluate(async()=>{const tb=[...document.querySelectorAll('.seg button')].find(x=>/^\s*practice\s*$/i.test(x.textContent));tb.click();await new Promise(r=>setTimeout(r,200));
   const cards=[...document.querySelectorAll('.bm-card')].filter(c=>/boss practice/i.test(c.textContent));const kind=cards.find(c=>/kindler/i.test(c.textContent));const n=cards.length;const d0=__sf.save().dust;
   kind.click();await new Promise(r=>setTimeout(r,3000));const r=__sf.room();return {n,boss:r.rbE&&r.rbE.riftBoss,practice:true};});
 ok(bp.n===8,'Practice lists 8 boss practices (7 rift bosses + the Hoarder)');
 ok(bp.boss==='The Kindler','boss practice brings the boss in right away');
 // 5. phone Builds tabs show the level
 const tabs=await p.evaluate(async()=>{__sf.builds();await new Promise(r=>setTimeout(r,250));const lv=document.querySelector('.bv-tabs .tab .lv');return lv&&getComputedStyle(lv).display!=='none'&&lv.offsetWidth>0;});
 ok(tabs,'Builds character tabs show the level on every screen size');
 // 6. Equip best
 const eb=await p.evaluate(async()=>{const s=__sf.save();for(const id in s.chars)s.chars[id].slots={sun:null,moon:null,rising:null};
   s.frags=[{id:9001,sign:'Pisces',deg:10,slot:'sun',rar:1,lvl:1,traits:['tide','fury'],transits:0},{id:9002,sign:'Aries',deg:3,slot:'sun',rar:0,lvl:1,traits:['heat','breath'],transits:0},
     {id:9003,sign:'Cancer',deg:5,slot:'moon',rar:0,lvl:1,traits:['soak','quick'],transits:0},{id:9004,sign:'Taurus',deg:5,slot:'rising',rar:0,lvl:1,traits:['stone','roots'],transits:0}];
   s.chars.ines.slots.rising=9004;__sf.persist();__sf.builds();await new Promise(r=>setTimeout(r,250));
   const tab=[...document.querySelectorAll('.bv-tabs .tab')][0];tab.click();await new Promise(r=>setTimeout(r,150));
   const btn=document.querySelector('.bv-best');if(!btn)return {btn:false};btn.click();await new Promise(r=>setTimeout(r,150));const k=s.chars.kairos.slots;return {btn:true,k,ines:s.chars.ines.slots.rising};});
 ok(eb.btn&&eb.k.sun===9001&&eb.k.moon===9003,'Equip best fills Kairos’s slots with his best fits ('+JSON.stringify(eb.k)+')');
 ok(eb.k.rising==null&&eb.ines===9004,'Equip best leaves fragments on other characters alone');
 // 7. puzzle answers are shuffled, and the right answer still works
 const pzl=await p.evaluate(async()=>{const pos=new Set();let right=0;
   for(let t=0;t<12;t++){window.__pz=null;__sfDaily.puzzle({head:'Test',rounds:[{q:'Q',opts:['A','B','C'],a:1}]});await new Promise(r=>setTimeout(r,30));
     const bs=[...document.querySelectorAll('.pzl-o')];pos.add(bs.findIndex(x=>x.dataset.i==='1'));bs.find(x=>x.dataset.i==='1').click();await new Promise(r=>setTimeout(r,30));if(window.__pz===true)right++;}
   // a wrong pick keeps the same order
   __sfDaily.puzzle({head:'Test',rounds:[{q:'Q',opts:['A','B','C','D'],a:2}]});await new Promise(r=>setTimeout(r,30));const o1=[...document.querySelectorAll('.pzl-o')].map(x=>x.dataset.i).join();
   document.querySelector('.pzl-o[data-i="0"]').click();await new Promise(r=>setTimeout(r,30));const o2=[...document.querySelectorAll('.pzl-o')].map(x=>x.dataset.i).join();
   document.querySelector('.pzl-o[data-i="2"]').click();
   return {pos:pos.size,right,same:o1===o2};});
 ok(pzl.pos>=2,'the right answer is not always in the same place ('+pzl.pos+' different positions in 12 tries)');
 ok(pzl.right===12,'picking the right answer still solves it');
 ok(pzl.same,'the order stays put after a wrong pick');
 // 8. First Fight: Kairos hits for under 10, Vices ~50 HP, the last step is a 60 s hold
 const ff=await p.evaluate(async()=>{__sf.mission('first',['kairos']);await new Promise(r=>setTimeout(r,2500));const tut=__sfDaily.tut(),out={};
   tut.i=1;tut.wait=false;tut.steps[1].setup();
   for(let i=0;i<30&&!__sf.en().some(e=>!e.dead&&e.spawnT<=0);i++)await new Promise(r=>setTimeout(r,100));
   await new Promise(r=>setTimeout(r,200));const e=__sf.en().find(e=>!e.dead&&e.spawnT<=0);out.hp=e&&e.maxHp;
   if(e){const h0=e.hp;__sf.hit(e,500,{src:__sf.p()});out.dmg=h0-e.hp;}
   tut.i=8;tut.wait=false;tut.st=0;const el=document.getElementById('tut');
   // show the last step (setup resets the timer)
   await new Promise(r=>setTimeout(r,100));
   return out;});
 ok(ff.hp>=40&&ff.hp<=60,'First Fight Vices have about 50 HP ('+ff.hp+')');
 ok(ff.dmg>0&&ff.dmg<10,'Kairos hits for under 10 there ('+ff.dmg+')');
 const hold=await p.evaluate(async()=>{const tut=__sfDaily.tut();tut.i=7;tut.wait=false;__sf.p().ultT=0;
   // jump to the last step through its real setup
   tut.i=8;const st=tut.steps[8];st.setup();tut.wait=false;
   await new Promise(r=>setTimeout(r,1200));const txt=(document.querySelector('#tut .tut-d')||{}).textContent||'';const at=tut.lastT;
   tut.lastT=59.6;await new Promise(r=>setTimeout(r,3500));return {txt,at,st:__sf.st(),done:tut.done};});
 ok(/Hold the square: \d+s left/.test(hold.txt),'the last step counts down ('+hold.txt+')');
 ok(hold.done,'after 60 seconds the First Fight ends');
 ok(errs.length===0,'no page errors'+(errs[0]?': '+errs[0]:''));
 console.log('DONE '+pass+'/'+(pass+fail));await b.close();server.close();})();
