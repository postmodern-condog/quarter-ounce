const fs=require("fs");const G=new Function(fs.readFileSync("model.js","utf8")+";return {I,PAIRS,CLASSICS,ROUNDS,BASICS,judge,amt,bestFix,dealNight,DRINKS,origin,balanced}")();
const {I,PAIRS,CLASSICS,ROUNDS,BASICS,judge,amt,bestFix,dealNight,DRINKS,origin,balanced}=G;
for(const k in PAIRS)for(const x of k.split('+'))if(!I[x])console.log('BAD ID',k);
if(process.argv[2])console.log=((l)=>(...a)=>globalThis.go&&l(...a))(console.log);
const show=(d)=>d.map(([i,q])=>amt(i,q)+' '+I[i].f).join(', ');
console.log('--classics');for(const c of CLASSICS){const r=judge(c.p);console.log(r.score,r.fault||'ok',c.name,'abv',r.m.abv.toFixed(1),'sw',(r.m.sour?Math.exp(r.m.sw):r.m.sw).toFixed(1),'acid',r.m.acid.toFixed(2),'bit',r.m.bitter.toFixed(2))}
console.log('--grapefruit alone');for(const [n,p,lo,hi] of [['Brown Derby',[['bourbon',2],['grapefruit',1],['honey',.5]],88,100],['Brown Derby, small',[['bourbon',1.5],['grapefruit',1],['honey',.5]],88,100],['Tequila, 1¾ grapefruit',[['tequila',2],['grapefruit',1.75],['agave',.25]],88,100],['No sugar',[['tequila',2],['grapefruit',1]],0,60],['Too much sugar',[['tequila',2],['grapefruit',.75],['agave',.75]],0,60],['Barely any',[['tequila',2],['grapefruit',.5],['agave',.25]],0,75]]){const s=judge(p);console.log(s.score>=lo&&s.score<=hi?'ok ':'BAD',s.score,s.fault||'ok',n)}
console.log('--vermouth is not a sour');for(const [n,p,sour] of [['Mezcal, 2 sweet vermouth',[['mezcal',1.5],['campari',.75],['sweetverm',2]],false],['Gin, 2 dry vermouth',[['gin',2],['dryverm',2]],false],['Vermouth and a little lemon',[['gin',2],['sweetverm',1],['lemon',.25]],true],['Daiquiri',[['rum',2],['lime',.75],['simple',.75]],true]]){const j=judge(p,{sour:false});console.log(j.m.sour===sour&&(j.fault==='miss')===sour?'ok ':'BAD',j.score,j.fault||'ok',n)}
console.log('--new drinks');for(const c of DRINKS){for(const [x] of c.p)if(!I[x])console.log('BAD ID',c.name,x);if(!origin(c.p).like)console.log('BAD','a known drink reads as new',c.name)}
for(const [n,p,want] of [['Half a Daiquiri',[['rum',1],['lime',.5],['simple',.5]],'like Daiquiri'],['Tart Daiquiri',[['rum',1.5],['lime',1],['simple',1]],'like Daiquiri'],['Daiquiri with agave',[['rum',2],['lime',.75],['agave',.75]],'like Daiquiri'],['Margarita, elderflower for orange',[['tequila',2],['elderflower',.75],['lime',.75],['agave',.25]],'riff Elderflower Gin Sour'],["Mezcal Bee's Knees",[['mezcal',2],['lemon',.75],['honey',.75]],"riff Bee's Knees"],['Rum, grapefruit, lime',[['rum',1.75],['agedrum',.25],['grapefruit',.5],['simple',.5],['lime',.5]],'riff Hemingway Daiquiri'],['Mezcal, pineapple, Bénédictine',[['mezcal',1.5],['pineapple',1],['benedictine',.5],['lime',.5]],'riff Matador'],['Tequila, Chartreuse, pineapple',[['tequila',2],['chartreuse',.75],['pineapple',.5]],'new'],['Only the spirit in common',[['mezcal',2],['campari',.25],['honey',.25]],'new']]){const o=origin(p),got=o.like?'like '+o.like:o.riff?'riff '+o.riff:'new';console.log(got===want?'ok ':'BAD',n,'->',got)}
console.log('--basics');for(const f of BASICS.frames.filter(f=>f.of)){const c=CLASSICS.find(c=>c.name===f.of),s=c?judge(c.p).score:0;console.log(s>=88?'ok ':'BAD',s,f.n)}
console.log('--fix start');for(const r of ROUNDS.filter(r=>r.k=='fix')){const j=judge(r.p,r.need);const f=bestFix(r.p,r.s,{},r.need);if(j.score>=75||!f||f.s<80)console.log('BAD','nothing to fix, or no way to fix it',r.id);console.log(r.n,j.score,j.fault,f&&`${f.id} ${f.dq} -> ${f.s}`)}
console.log('--nights');
for(const r of ROUNDS)if((r.k==='fix'?r.need.sour:r.need&&r.need.sour===true||!!r.p&&judge(r.p).m.sour)&&r.g!=='sour')console.log('BAD','a sour tagged',r.g,r.id);
{let seen=[],last=[],bad=0;const use={};for(let n=0;n<2000;n++){const ids=dealNight(seen,last),g=ids.map(id=>ROUNDS.find(r=>r.id===id).g);
if(new Set(ids).size!==6||g.filter(x=>x==='sour').length!==2||new Set(g).size!==4||g.some((x,i)=>x===g[i+1])||ids.some(id=>last.includes(id)))bad++;
for(const id of ids){use[id]=(use[id]||0)+1;seen=[...seen.filter(x=>x!==id),id]}last=ids}
console.log(bad?'BAD':'ok ',bad,'of 2000 nights break the mix');const no=ROUNDS.filter(r=>!use[r.id]).map(r=>r.id);if(no.length)console.log('BAD','never dealt',no.join())}
const only=process.argv[2];if(!only)process.exit();globalThis.go=1;
const A=[.25,.5,.75,1,1.5,2];
for(const r of ROUNDS.filter(r=>r.k!='fix'&&only.split(',').includes(r.id))){let out=[];const base=r.p||[];
 const rec=(d,st)=>{if(d.length>base.length||0){const j=judge(d,r.need);out.push([j.score,show(d)])}
  if(d.length-base.length>=(r.p?2:4))return;for(let i=st;i<r.s.length;i++){const id=r.s[i];for(const q of I[id].u?[1,2]:(isS(id)?[.75,1,1.5,2]:[.25,.5,.75,1])){rec([...d,[id,q]],i+1)}}};
 const isS=id=>I[id].t=='spirit';rec(base,0);out.sort((a,b)=>b[0]-a[0]);
 console.log(r.id,r.t,'| n>=90:',out.filter(o=>o[0]>=90).length,'of',out.length);out.filter((o,i)=>i%Math.max(1,Math.floor(out.filter(o=>o[0]>=90).length/3))==0).slice(0,3).forEach(o=>console.log('   ',o[0],o[1]))}
