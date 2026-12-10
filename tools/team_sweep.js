// Plays every possible 3-person team (14 characters → 364 teams) with the balance bot, in parallel shards.
// Usage: node team_sweep.js [dummy|waves] [--jobs 4] [--teams a+b+c,...]   → out/sweep_<mode>.json + out/sweep_<mode>.md
const {spawn}=require('child_process'),fs=require('fs'),path=require('path');
const args=process.argv.slice(2),mode=args[0]&&!args[0].startsWith('--')?args[0]:'dummy';
const opt=k=>{const i=args.indexOf('--'+k);return i>=0?args[i+1]:null;};const jobs=+(opt('jobs')||4);
const ids=['kairos','ines','bram','noemi','theo','lucan','cass','dess','zoe','nia','moth','basil','seth','cain'];
let teams=[];if(opt('teams'))teams=opt('teams').split(',');else for(let a=0;a<ids.length;a++)for(let b=a+1;b<ids.length;b++)for(let c=b+1;c<ids.length;c++)teams.push([ids[a],ids[b],ids[c]].join('+'));
const shards=Array.from({length:jobs},()=>[]);teams.forEach((t,i)=>shards[i%jobs].push(t));
const outDir=path.join(__dirname,'..','out');
const run=(list,port)=>new Promise(ok=>{const p=spawn(process.execPath,['balance_ch2.js',mode,'--teams',list.join(','),'--json',path.join(outDir,'sweep_'+mode+'_'+port+'.json')],{cwd:__dirname,env:Object.assign({},process.env,{SF_PORT:String(port)})});
  let n=0;p.stdout.on('data',d=>{n+=(String(d).match(/^\{/gm)||[]).length;process.stdout.write('.');});p.on('close',()=>ok());});
(async()=>{const t0=Date.now();await Promise.all(shards.map((s,i)=>run(s,5600+i)));
  let all=[];for(let i=0;i<jobs;i++){const f=path.join(outDir,'sweep_'+mode+'_'+(5600+i)+'.json');if(fs.existsSync(f))all=all.concat(JSON.parse(fs.readFileSync(f,'utf8')));}
  all=all.filter(r=>!r.err);fs.writeFileSync(path.join(outDir,'sweep_'+mode+'.json'),JSON.stringify(all,null,1));
  console.log('\n'+all.length+' runs in '+Math.round((Date.now()-t0)/60000)+' min');})();
