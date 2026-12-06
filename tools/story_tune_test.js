// Story tuning: Vices take ~4-5 hits in story fights (Battle unchanged), Garrison is a 60 s hold with an elite,
// Carry Him is harder, and Lucas's Forgotten Memory is longer.
const {chromium}=require('playwright'),serve=require('./serve');
const MODE=process.argv[2]||'desk';
(async()=>{const {server,url}=await serve();const b=await chromium.launch();let pass=0,fail=0;const errs=[];
 const ok=(c,m)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+m);};
 const vp=MODE==='phone'?{viewport:{width:844,height:390},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1280,height:720}};
 const p=await b.newPage(vp);p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>localStorage.setItem('starfall-ascent-prefs',JSON.stringify({music:0,sfx:0,tutDone:true,guideSeen:true,tips:false})));
 await p.goto(url);await p.waitForTimeout(700);
 // 1. Garrison: hits-to-kill, the hold timer, the elite, the win at 60 s
 const g=await p.evaluate(async()=>{const wait=ms=>new Promise(r=>setTimeout(r,ms));__sf.mission('garrison',['kairos','ines','bram']);await wait(2500);
   const m=__sf.m(),out={hold:m.M.hold};for(const mm of __sf.team().members){mm.def=1;}
   for(let i=0;i<40&&!__sf.en().some(e=>!e.dead&&e.spawnT<=0&&e.type==='gossip');i++)await wait(100);
   await wait(200);const atk=__sf.team().members.reduce((a,mm)=>a+mm.atk,0)/3,e=__sf.en().find(e=>!e.dead&&e.spawnT<=0&&e.type==='gossip');
   out.hits=e?e.maxHp/atk:0;out.hud=(document.body.innerText.match(/Hold the square · \d+s/)||[''])[0]||m.goals&&m.goals[0]&&m.goals[0].t;
   m.holdT=21;await wait(600);out.elite=m.eliteE&&{hp:m.eliteE.maxHp,el:m.eliteE.elite};
   m.holdT=59.5;await wait(2800);out.res=window.__mres;out.st=__sf.st();return out;});
 ok(g.hold===60,'Garrison is a 60-second hold');
 ok(g.hits>=4*1.3-0.3,'Garrison Gossips take 4+ hits, a bit tankier ('+g.hits.toFixed(1)+' hits)');
 ok(g.elite&&g.elite.el==='shielded'&&g.elite.hp>100,'an elite Vice joins at 20 s ('+JSON.stringify(g.elite)+')');
 ok(g.res===true,'holding to 60 s wins');
 // 2. Battle (not story) is unchanged: a Rift Gossip keeps its normal HP
 const bt=await p.evaluate(async()=>{__sf.battle(['kairos'],'rift_earth',0,{tier:1});await new Promise(r=>setTimeout(r,1500));
   const e=__sf.mk('gossip',300,200,{instant:true,elite:null});await new Promise(r=>setTimeout(r,300));return {hp:e.maxHp,atk:__sf.p().atk};});
 ok(bt.hp/bt.atk<4,'Battle Vices are not changed ('+(bt.hp/bt.atk).toFixed(1)+' hits)');
 // 3. Carry Him: slower carry, hits land while carried, ambushes
 const c=await p.evaluate(async()=>{const wait=ms=>new Promise(r=>setTimeout(r,ms));window.__mres=undefined;__sf.mission('carry',['ines','bram']);await wait(2500);
   const m=__sf.m(),o=m.obj,out={hard:m.M.hard};for(const mm of __sf.team().members)mm.def=1;
   __sf.swap(1);await wait(400);out.carried=o.carried;
   const e=__sf.mk('gossip',o.x,o.y,{instant:true,elite:null});Object.assign(e,{spawnT:0,spd:0});e.x=o.x;e.y=o.y;o.hp=100;await wait(1000);out.carryHit=100-o.hp;e.dead=true;
   o.wi=Math.ceil(m.path.length*0.34);await wait(500);out.amb=m.amb;out.elite=__sf.en().some(q=>!q.dead&&q.elite==='hasted');
   out.alive=__sf.en().filter(q=>!q.dead).length;return out;});
 ok(c.hard&&c.carried,'Carry Him is in hard mode and Bram can carry');
 ok(c.carryHit>0,'Vices can still hurt Kairos while Bram carries him (−'+c.carryHit.toFixed(1)+')');
 ok(c.amb>=1&&c.elite,'an ambush with a hasted elite hits a third of the way');
 // 4. Lucas: longer
 const l=await p.evaluate(async()=>{__sf.mission('lucas_alone',['lucan']);await new Promise(r=>setTimeout(r,1500));const M=__sf.m().M;return {k:M.kills,max:M.max};});
 ok(l.k===20&&l.max===4,'Forgotten Memory is longer (20 Vices, up to 4 at once)');
 ok(errs.length===0,'no page errors'+(errs[0]?': '+errs[0]:''));
 console.log('DONE '+pass+'/'+(pass+fail));await b.close();server.close();})();
