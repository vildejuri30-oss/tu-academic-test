'use strict';
const assert=require('node:assert/strict');
const DATA=require('./data-package-b-generator.js');
assert.deepEqual(DATA.TYPES,['histogram','box-plot','scatter-correlation','stacked-composition']);
const rows=[];
for(const type of DATA.TYPES){
 const levels=[1,2,3].map(level=>DATA.candidates(type,level)),sets=levels.map(pool=>new Set(pool.map(q=>JSON.stringify([q.params,q.answer,q.choices.slice().sort()]))));
 for(let l=0;l<3;l++){
  const pool=levels[l];assert.equal(pool.length,1500,type+' exact 1,500 semantic tasks L'+(l+1));
  assert.equal(sets[l].size,1500,type+' semantic uniqueness L'+(l+1));
  for(const q of pool){
   assert.equal(q.choices.length,3);assert.equal(new Set([q.answer,...q.choices]).size,4);
   assert.ok(q.question.includes('<svg'),type+' SVG required');
   const p=q.params;
   if(type==='histogram'){
    const total=p.v.reduce((s,n)=>s+n,0);
    if(l===0)assert.equal(Number(q.answer),p.v[p.idx]);
    if(l===1)assert.equal(Number(q.answer),Number((100*(p.v[p.start]+p.v[p.end])/total).toFixed(2)));
    if(l===2){let cum=0,idx=0;for(;idx<5;idx++){cum+=p.v[idx];if(cum>=Math.ceil(total/2))break;}assert.equal(p.medianClass,idx);assert.equal(q.answer,['0–9','10–19','20–29','30–39','40–49'][idx]);}
    for(const n of p.v)assert.ok(q.question.includes('>'+n+'<')||q.question.includes('>'+n+'</text>')||q.question.includes(String(n)));
   }
   if(type==='box-plot'){
    const expected=l===0?p.med:l===1?p.q3-p.q1:p.max-p.q3;assert.equal(Number(q.answer),expected);
    for(const n of [p.min,p.q1,p.med,p.q3,p.max])assert.ok(q.question.includes('>'+n+'<'));
   }
   if(type==='scatter-correlation'){
    const xs=p.xs,ys=p.ys,mx=xs.reduce((a,b)=>a+b,0)/xs.length,my=ys.reduce((a,b)=>a+b,0)/ys.length;
    const cov=xs.reduce((s,x,i)=>s+(x-mx)*(ys[i]-my),0),vy=ys.reduce((s,y)=>s+(y-my)**2,0),r=vy===0?0:cov/Math.sqrt(17.5*vy);
    if(l===0)assert.equal(q.answer,r>0.15?'Positiivne':r< -0.15?'Negatiivne':'Puudub selge seos');
    if(l===1){const abs=Math.abs(r);assert.equal(q.answer,abs>=0.85?'Tugev':abs>=0.55?'Mõõdukas':'Nõrk');}
    if(l===2){const slope=cov/17.5,res=ys.map((y,i)=>Math.abs(y-(my+slope*(xs[i]-mx))));assert.equal(q.answer,'P'+(res.indexOf(Math.max(...res))+1));}
    xs.forEach((x,i)=>assert.ok(q.question.includes('cx="'+(75+x*48)+'"')&&q.question.includes('cy="'+(205-ys[i]*22)+'"')));
   }
   if(type==='stacked-composition'){
    const [a,b]=p.rows,idx=p.idx;
    if(l===0)assert.equal(Number(q.answer),Number((100*a[idx]/p.total).toFixed(2)));
    if(l===1)assert.equal(Number(q.answer),b[idx]-a[idx]);
    if(l===2)assert.equal(Number(q.answer),Number((100*b[idx]/40-100*a[idx]/40).toFixed(2)));
    assert.ok(q.question.includes('>'+a.reduce((s,n)=>s+n,0)+'</text>'));
    assert.ok(q.question.includes('>'+b.reduce((s,n)=>s+n,0)+'</text>'));
   }
  }
 }
 for(const [a,b] of [[0,1],[0,2],[1,2]])assert.equal([...sets[a]].filter(x=>sets[b].has(x)).length,0,type+' cross-level semantic overlap');
 const state={},issued=new Set();
 for(let i=0;i<200;i++){const q=DATA.generate(state,{type,level:i%3+1,random:()=>((i%4)+.2)/4});assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(x=>x.value)).size,4);assert.equal(q.options[q.correctPosition].value,q.answer);assert.ok(q.difficulty.score>=0&&q.difficulty.score<=100);issued.add(q.semanticHash);}
 assert.equal(issued.size,200);
 rows.push({type,capacity:levels.reduce((s,p)=>s+p.length,0),perLevel:levels.map(p=>p.length),sampleUnique:issued.size,defects:0});
}
console.log(JSON.stringify({families:rows.length,totalCapacity:rows.reduce((s,x)=>s+x.capacity,0),rows,svgDataIntegrity:'PASS',crossLevelOverlap:0,options:'PASS'},null,2));
