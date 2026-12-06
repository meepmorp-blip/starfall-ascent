// NPC murmurs: one wordless voice per spoken line (dialogue and cutscenes), with boy / girl / kid / man / woman / old voices.
const {chromium}=require('playwright'),serve=require('./serve');
const MODE=process.argv[2]||'desk';
(async()=>{const {server,url}=await serve();const b=await chromium.launch();let pass=0,fail=0;const errs=[];
 const ok=(c,m)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+m);};
 const vp=MODE==='phone'?{viewport:{width:844,height:390},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1280,height:720}};
 const p=await b.newPage(vp);p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(()=>localStorage.setItem('starfall-ascent-prefs',JSON.stringify({music:0,sfx:0.6,tutDone:true,guideSeen:true,tips:false})));
 await p.goto(url);await p.waitForTimeout(700);await p.evaluate(()=>{const it=[...document.querySelectorAll('.tm-item')].find(x=>/settings/i.test(x.textContent));it.click();});await p.waitForTimeout(200);
 const V=await p.evaluate(()=>__sfDaily.voices());const by=Object.fromEntries(V.map(v=>[v[0],v[2]]));
 if(process.env.SHOW)console.log(V.map(v=>v.join(' · ')).join('\n'));
 ok(by.kairos==='boy'&&by.ines==='girl'&&by.bram==='boy'&&by.noemi==='girl'&&by.cass==='girl'&&by.dess==='girl','the cast: boys and girls ('+['kairos','ines','bram','noemi','cass','dess'].map(k=>k+'='+by[k]).join(', ')+')');
 ok(by.matteo==='oldman','Old Matteo sounds old');
 ok(by.mxkid==='child'&&by.pgirl==='child','kids sound like kids (mxkid='+by.mxkid+', pgirl='+by.pgirl+')');
 ok(by.nurse==='woman'&&by.qmother==='woman'&&by.nun==='woman','women sound like women');
 ok(by.soldier==='man'&&by.dock==='man','men sound like men');
 ok(by.n==null&&by.th==null,'narration is silent');
 const types=new Set(Object.values(by).filter(Boolean));
 ok(['boy','girl','child','man','woman','oldman','oldwoman'].every(t=>types.has(t)),'all seven voices are in use ('+[...types].join(', ')+')');
 // every spoken line murmurs
 const cnt=await p.evaluate(async()=>{window.__mxMurmurs=0;__sfDaily.dialog([['kairos','One.'],['n','A pause.'],['ines','Two.'],['matteo','Three.']]);await new Promise(r=>setTimeout(r,300));
   const seen=[window.__mxMurmurs|0];for(let i=0;i<3;i++){document.querySelector('.dlg-wrap').click();await new Promise(r=>setTimeout(r,250));seen.push(window.__mxMurmurs|0);}return seen;});
 ok(JSON.stringify(cnt)==='[1,1,2,3]','every spoken line murmurs once, narration does not ('+cnt+')');
 ok(by.mother==='woman','Tessa’s mother sounds like a woman ('+by.mother+')');
 ok(errs.length===0,'no page errors'+(errs[0]?': '+errs[0]:''));
 console.log('DONE '+pass+'/'+(pass+fail));await b.close();server.close();})();
