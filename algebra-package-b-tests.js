'use strict';
const assert=require('node:assert/strict');
const ALG=require('./algebra-package-b-generator.js');
const expected=['fraction-operations','linear-equations','power-laws','linear-inequalities'];
assert.deepEqual(ALG.TYPES,expected);
const semantic=(x)=>{const p={...x.params};delete p.phr;return JSON.stringify([x.type,p,String(x.answer),x.choices.slice().sort()]);};
const rows=[];
for(const type of ALG.TYPES){
 const levels=[];
 for(let level=1;level<=3;level++){
  const pool=ALG.candidates(type,level),keys=new Set(pool.map(semantic));
  assert.equal(pool.length,4500,type+' L'+level+' should contain 4,500 wording variants');
  assert.equal(keys.size,1500,type+' L'+level+' should contain 1,500 unique semantic tasks');
  assert.equal(ALG.capacity(type,level).unique,1500);
  for(const item of pool){
   assert.equal(item.choices.length,3);
   assert.equal(new Set([item.answer,...item.choices]).size,4);
   const p=item.params,answer=Number(item.answer);
   if(type==='fraction-operations'&&level===1)assert.equal(answer,p.a*p.whole/p.b);
   if(type==='fraction-operations'&&level===2)assert.equal(answer,p.b*p.part/p.a);
   if(type==='fraction-operations'&&level===3)assert.equal(answer,p.a*p.c*p.whole/(p.b*p.d));
   if(type==='linear-equations'&&level===1)assert.equal(answer,p.b-p.a);
   if(type==='linear-equations'&&level===2)assert.equal(answer,(p.c-p.b)/p.a);
   if(type==='linear-equations'&&level===3)assert.equal(answer,(p.d-p.a*p.b)/(p.a-p.c));
   if(type==='power-laws'&&level===1)assert.equal(answer,p.a*p.a+p.b);
   if(type==='power-laws'&&level===2)assert.equal(answer,p.c*p.a**(p.m+p.n));
   if(type==='power-laws'&&level===3)assert.equal(answer,p.c*p.a**(p.m*p.n-p.k));
   if(type==='linear-inequalities'&&level===1)assert.equal(item.answer,'x < '+p.k);
   if(type==='linear-inequalities'&&level===2)assert.equal(item.answer,'x ≥ '+p.k);
   if(type==='linear-inequalities'&&level===3)assert.equal(item.answer,Number(((p.lo-p.b)/p.scale).toFixed(3))+' < x ≤ '+p.hi);
  }
  assert.equal(keys.size,1500,type+' semantic uniqueness after wording normalization L'+level);
  levels.push(keys);
  const sample=ALG.candidates(type,level)[0],feedback=ALG.explainDistractor(sample,sample.choices[0]);assert.equal(typeof feedback,'string');assert.ok(feedback.includes('Tõenäoline viga'),type+' remediation feedback');
  for(let i=0;i<30;i++){
   const item=ALG.generate({}, {type,level,random:()=>((i%4)+0.25)/4});
   assert.equal(item.options.length,4);
   assert.equal(new Set(item.options.map(o=>o.value)).size,4);
   assert.equal(item.options[item.correctPosition].value,item.answer);
  }
 }
 for(const [a,b] of [[0,1],[0,2],[1,2]]){
  const overlap=[...levels[a]].filter(k=>levels[b].has(k)).length;
  assert.equal(overlap,0,type+' cross-level semantic overlap L'+(a+1)+'/L'+(b+1));
 }
 rows.push({type,levelCapacities:[1,2,3].map(l=>ALG.capacity(type,l).unique),total:4500,crossLevelOverlap:0});
}
console.log(JSON.stringify({families:ALG.TYPES.length,semanticTasksPerLevel:1500,wordingVariants:3,rows,result:'PASS'},null,2));
