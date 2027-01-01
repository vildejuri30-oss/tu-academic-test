'use strict';
const assert=require('node:assert/strict');
const M=require('./algebra-package-c-generator.js');
assert.deepEqual(M.TYPES,['quadratic-equation','powers-roots','compound-interest','age-system']);
const reports=[];
for(const type of M.TYPES){
 const pools=[1,2,3].map(l=>M.candidates(type,l)),sets=pools.map(pool=>new Set(pool.map(q=>JSON.stringify([q.params,q.question,q.answer,q.choices.slice().sort()]))));
 for(let l=0;l<3;l++){
  const pool=pools[l];assert.equal(pool.length,1500,type+' capacity L'+(l+1));assert.equal(sets[l].size,1500);
  for(const q of pool){
   assert.equal(q.choices.length,3);assert.equal(new Set([q.answer,...q.choices]).size,4);
   const p=q.params;
   if(type==='quadratic-equation'){
    const [r1,r2]=p.roots;assert.equal(p.a*r1*r1+p.b*r1+p.c,0);assert.equal(p.a*r2*r2+p.b*r2+p.c,0);
    if(l===1)assert.equal(Number(q.answer),p.discriminant);
    if(l===2)assert.ok(q.answer.includes('x²'));
   }
   if(type==='powers-roots'){
    if(l===0){const n=Number(q.answer);assert.equal(n*n,Number(q.question.match(/√(\d+)/)?.[1]));}
    if(l===1)assert.equal(Number(q.answer),p.base**p.exponent*p.factor);
    if(l===2){const n=Number(q.question.match(/√(\d+)/)?.[1]);assert.equal(Number(q.answer),n);}
   }
   if(type==='compound-interest'){
    const simple=p.principal*(1+p.rate*p.years/100),compound=p.principal*(1+p.rate/100)**p.years;
    const expected=l===0?simple:l===1?compound:compound-simple;
    assert.equal(Number(q.answer),Number(expected.toFixed(3)));
   }
   if(type==='age-system'){
    const expected=l===0?p.older:l===1?p.younger+p.older+2*p.years:p.younger;
    assert.equal(Number(q.answer),expected);
   }
  }
 }
 for(const [a,b] of [[0,1],[0,2],[1,2]])assert.equal([...sets[a]].filter(x=>sets[b].has(x)).length,0,type+' cross-level overlap');
 const state={},issued=new Set();
 for(let i=0;i<200;i++){const q=M.generate(state,{type,level:i%3+1,random:()=>((i%4)+.2)/4});assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(x=>x.value)).size,4);assert.equal(q.options[q.correctPosition].value,q.answer);issued.add(q.semanticHash);}
 assert.equal(issued.size,200);
 reports.push({type,capacity:4500,sample:200,unique:issued.size,defects:0});
}
console.log(JSON.stringify({families:4,totalCapacity:18000,reports,result:'PASS'},null,2));
