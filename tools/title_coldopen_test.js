// Title screen → first-time players go straight into the animated New Year's Eve cold open → the black cloak's 30-second hold →
// the time stop at 11:59:59 → the frozen panels. Returning players continue where they were; the old menu is the in-game Menu.
const {chromium}=require('playwright'),serve=require('./serve');
const MODE=process.argv[2]||'desk';
(async()=>{const {server,url}=await serve();const b=await chromium.launch();let pass=0,fail=0;const errs=[];
 const ok=(c,m)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+m);};
 const vp=MODE==='phone'?{viewport:{width:844,height:390},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1280,height:720}};
 const p=await b.newPage(vp);p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>{if(!localStorage.getItem('starfall-ascent-prefs'))localStorage.setItem('starfall-ascent-prefs',JSON.stringify({music:0,sfx:0}));});
 const wait=ms=>p.waitForTimeout(ms);
 await p.goto(url+'?title');await wait(800);
 const t0=await p.evaluate(()=>({title:!!document.querySelector('.title-screen'),txt:document.querySelector('.title-screen').innerText}));
 ok(t0.title&&/start/i.test(t0.txt)&&/Begin/.test(t0.txt),'the game opens on the title screen: “Tap to start · Begin”');
 await p.click('.title-screen',{position:{x:300,y:200}});await wait(1500);
 const f1=await p.evaluate(()=>({film:!!document.querySelector('.film-wrap'),st:__sf.st()}));
 ok(f1.film,'a first-time player goes straight into the animated cold open');
 await wait(2500);
 const f2=await p.evaluate(()=>({cap:document.querySelector('.film-wrap .cut-cap').textContent,sub:document.querySelector('.film-wrap .say').textContent}));
 ok(/New Year/.test(f2.cap)&&f2.sub.length>5,'New Year’s Eve, with spoken lines ('+f2.sub+')');
 // let the 10 PM shot play into the 11 PM shot
 await wait(9500);const f3=await p.evaluate(()=>document.querySelector('.film-wrap .cut-cap').textContent);
 ok(/11:00 PM/.test(f3),'one hour later the city is falling apart ('+f3+')');
 await p.click('.film-wrap .skip');await wait(1800);
 const fg=await p.evaluate(()=>{const m=__sf.m();return {st:__sf.st(),dis:m&&m.M.disguise,hold:m&&m.M.hold};});
 ok(fg.st==='play'&&fg.dis==='cloak'&&fg.hold===30,'then the player is the black cloak, holding for 30 seconds');
 const atk=await p.evaluate(async()=>{const wait=ms=>new Promise(r=>setTimeout(r,ms));const q=__sf.p();q.iframe=99;
   for(const e of __sf.en())e.dead=true;const e=__sf.mk('deadline',q.x+90,q.y,{instant:true,elite:null});Object.assign(e,{spawnT:0,spd:0,hp:5000,maxHp:5000});e.x=q.x+90;e.y=q.y;
   q.atkCd=0;q.tapBuf=0.2;await wait(150);const orb=(__sf.m().orbs||[]).length;await wait(450);const dmg=5000-e.hp;
   const cd0=q.cd.sun;__sf.sun&&0;
   return {orb,dmg,shotsFlying:__sf.shots().length};});
 ok(atk.orb>=1&&atk.dmg>0,'his basic forms a dark water orb on the enemy and hurts it ('+atk.dmg.toFixed(0)+')');
 ok(atk.shotsFlying===0,'it is magic on the target, not a projectile');
 const oneHit=await p.evaluate(async()=>{const q=__sf.p();const e=__sf.mk('deadline',q.x-90,q.y,{instant:true,elite:null});Object.assign(e,{spawnT:0,spd:0});e.x=q.x-90;e.y=q.y;
   for(const x of __sf.en())if(x!==e)x.dead=true;q.atkCd=0;q.tapBuf=0.2;await new Promise(r=>setTimeout(r,700));return e.dead;});
 ok(oneHit,'one orb is enough to destroy a Vice (even a Deadline)');
 await p.keyboard.press('Escape');await wait(400);
 const pz=await p.evaluate(()=>({txt:(document.querySelector('.pz')||{}).innerText||'',party:!!document.querySelector('.pz .pz-party')}));
 ok(pz.txt&&!pz.party&&!/Kairos/i.test(pz.txt),'the pause menu shows the Black Cloak, not Kairos');
 await p.keyboard.press('Escape');await wait(300);
 await p.keyboard.press('KeyQ');await wait(80);await p.keyboard.press('KeyR');await wait(80);const blk=await p.evaluate(()=>JSON.stringify(__sf.texts().slice(-8)));
 ok(/nothing left|Not yet/.test(blk),'no skills and no Ultimate before midnight');
 const hud=await p.evaluate(()=>document.body.innerText.match(/11:59:\d\d PM/)?'dom':'canvas');
 // jump to the last second: the time stop fires by itself
 await p.evaluate(()=>{__sf.m().holdT=29.8;});await wait(600);
 const ult=await p.evaluate(()=>({ulted:!!__sf.m().ulted,ts:__sf.team().timeStop>0}));
 ok(ult.ulted&&ult.ts,'at 11:59:59 he stops time on his own');
 await wait(4500);
 const after=await p.evaluate(()=>({st:__sf.st(),line:(document.querySelector('.cut-dlg .say')||{}).textContent||''}));
 ok(after.st==='cutscene','then the frozen-time scene plays');
 const lines=await p.evaluate(async()=>{const seen=[];for(let i=0;i<90&&__sf.st()==='cutscene';i++){const s=(document.querySelector('.cut-dlg .say')||{}).textContent||'';if(s&&!seen.includes(s))seen.push(s);__sf.cutNext();await new Promise(r=>setTimeout(r,120));}return seen.join(' | ');});
 ok(/finish it/.test(lines)&&/Find me before they do/.test(lines),'he leaves the child with “finish it” and “Find me before they do.”');
 ok(/11:59/.test(lines),'the orphanage clock still reads 11:59 (canon kept)');
 // returning player: the title offers Continue and resumes the story where it was saved
 await p.goto(url+'?title');await wait(800);
 const t2=await p.evaluate(()=>document.querySelector('.title-screen').innerText);
 ok(/Continue · Chapter 1/.test(t2),'a returning player sees “Continue · Chapter 1 · …” ('+t2.split('\n').pop()+')');
 // finished the chapter: the title goes to Meridian
 await p.evaluate(()=>{const s=__sf.save();s.ch1b=Object.assign(s.ch1b||{},{done:true});__sf.persist();});
 await p.goto(url+'?title');await wait(800);
 const t3=await p.evaluate(()=>document.querySelector('.title-screen').innerText);
 ok(/Meridian/.test(t3),'after Chapter 1 the title goes into Meridian');
 await p.click('.title-screen',{position:{x:300,y:200}});await wait(1800);
 ok(await p.evaluate(()=>__sf.st()==='play'&&__sf.room()&&/^m_mx_/.test(__sf.room().def.id||'')),'tapping drops you into the city');
 // the old main menu is now the in-game Menu, with Continue first
 await p.goto(url+'?title');await wait(800);await p.click('.tt-btn:has-text("Menu")');await wait(300);
 const menu=await p.evaluate(()=>[...document.querySelectorAll('.tm-item')].map(x=>x.querySelector('.tm-l').textContent));
 ok(menu[0]==='Continue'&&menu.includes('Battle')&&menu.includes('Builds'),'Menu: Continue first, then Battle, Builds… ('+menu.join(', ')+')');
 ok(errs.length===0,'no page errors'+(errs[0]?': '+errs[0]:''));
 console.log('DONE '+pass+'/'+(pass+fail));await b.close();server.close();})();
