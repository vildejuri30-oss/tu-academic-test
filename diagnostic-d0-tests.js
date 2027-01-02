'use strict';
const assert=require('node:assert/strict');
const D0=require('./diagnostic-d0.js');
const M=require('./generator.js'),C=require('./curriculum-generator.js'),A=require('./advanced-generator.js');
const all=[...M.TYPES,...C.TYPES,...A.TYPES];
assert.equal(D0.taskCount,37);
assert.equal(D0.tasks.length,37);
assert.equal(new Set(D0.tasks.map(x=>x.family)).size,37);
assert.deepEqual([...D0.tasks.map(x=>x.family)].sort(),[...all].sort());
assert.equal(new Set(D0.tasks.map(x=>x.semanticHash)).size,37);
assert.deepEqual(D0.blocks,{data:3,math:19,figures:15});
assert.deepEqual(D0.levelCounts,{1:13,2:12,3:12});
for(const q of D0.tasks){
 assert.equal(q.options.length,4,q.id+' options');
 assert.equal(new Set(q.options.map(x=>String(x.value))).size,4,q.id+' unique options');
 assert.ok(q.options.some(x=>String(x.value)===String(q.answer)),q.id+' answer in options');
 assert.ok(q.question&&q.explanation,q.id+' prompt/explanation');
 assert.ok(D0.reservedHashes.includes(q.semanticHash));
}
const reserved=new Set(D0.reservedHashes);
const byProvider={m03:M,curriculum:C,advanced:A};
for(const q of D0.tasks){
 const g=byProvider[q.provider],pool=g.candidates(q.family,q.level);
 assert.ok(pool.length>0,q.id+' source pool');
 let matches;
 if(q.provider==='m03'){
  const param=M.hash(JSON.stringify(q.params));
  const semantic=M.hash(JSON.stringify({question:q.question,answer:String(q.answer),choices:q.options.map(x=>String(x.value)).filter(x=>x!==String(q.answer)).sort()}));
  matches=pool.filter(x=>M.hash(JSON.stringify(x.params))===param);
  assert.ok(matches.length>0,q.id+' params must exist in source pool');
  assert.equal(semantic,q.semanticHash,q.id+' semantic hash');
 }else if(q.provider==='advanced'){
  const sig=A.hash(JSON.stringify([q.question,String(q.answer),q.options.map(x=>String(x.value)).filter(x=>x!==String(q.answer)).sort()]));
  assert.equal(sig,q.semanticHash,q.id+' semantic hash');
 }else{
  const p={...q.params};delete p.phr;if(q.family==='numeric-sequence')delete p.variant;
  const sig=C.hash(JSON.stringify([q.family,p,String(q.answer),q.options.map(x=>String(x.value)).filter(x=>String(x)!==String(q.answer)).sort()]));
  assert.equal(sig,q.semanticHash,q.id+' semantic hash');
 }
}
const data={diagnosticReservedHashes:[...reserved]};
for(const q of D0.tasks){
 const g=byProvider[q.provider],item=g.generate(data,{type:q.family,level:q.level});
 assert.ok(!reserved.has(item.hash),q.id+' leaked into training generation');
}
console.log(JSON.stringify({d0Tasks:37,families:37,blocks:D0.blocks,levels:D0.levelCounts,uniqueD0Hashes:37,reservedHashes:reserved.size,trainingLeaks:0,optionContractFailures:0,result:'PASS'},null,2));
