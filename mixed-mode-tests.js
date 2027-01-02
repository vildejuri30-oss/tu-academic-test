'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const M03=require('./generator.js');
const CUR=require('./curriculum-generator.js');
const ADV=require('./advanced-generator.js');
const DATA=require('./data-package-a-generator.js');
const ALG=require('./algebra-package-b-generator.js');
const DATA_B=require('./data-package-b-generator.js');
const DATA_C=require('./data-package-c-generator.js');
const ALG_C=require('./algebra-package-c-generator.js');
const SPACE=require('./spatial-package-generator.js');
const index=fs.readFileSync('index.html','utf8');
const serviceWorker=fs.readFileSync('sw.js','utf8');
const blocks={
 data:['data-graph','ligikaudu','graph-assertion',...DATA.TYPES,...DATA_B.TYPES,...DATA_C.TYPES],
 math:[...CUR.TYPES,...ALG.TYPES,...ALG_C.TYPES,'divisibility','probability','dice-probability','grid-area','logic-statements','matching','order'],
 figures:[...M03.TYPES,...SPACE.TYPES]
};
const all=[...M03.TYPES,...CUR.TYPES,...ADV.TYPES,...DATA.TYPES,...DATA_B.TYPES,...DATA_C.TYPES,...ALG.TYPES,...ALG_C.TYPES,...SPACE.TYPES];
assert.equal(all.length,62,'expected 62 active generator families');
const assigned=Object.values(blocks).flat();
assert.equal(assigned.length,62,'each family must appear exactly once');
assert.equal(new Set(assigned).size,62,'block assignment must not overlap');
assert.deepEqual([...assigned].sort(),[...all].sort(),'every active family must be assigned');
assert.equal(blocks.data.length,15);
assert.equal(blocks.math.length,27);
assert.equal(blocks.figures.length,20);
const schedulerSource=index.match(/function mixedBlockSequence\(count\)\{[\s\S]*?\n\}/);
assert.ok(schedulerSource,'mixed block scheduler must exist');
const mixedBlockSequence=new Function('MIXED_WEIGHTS','return ('+schedulerSource[0]+')')({data:2,math:3,figures:2});
for(const n of [5,7,10,14,21,40]){
 for(let trial=0;trial<100;trial++){
  const out=mixedBlockSequence(n),used={data:out.filter(x=>x==='data').length,math:out.filter(x=>x==='math').length,figures:out.filter(x=>x==='figures').length};
  assert.equal(out.length,n);
  assert.ok(Math.abs(used.data-n*2/7)<=1,'data block allocation drift');
  assert.ok(Math.abs(used.math-n*3/7)<=1,'math block allocation drift');
  assert.ok(Math.abs(used.figures-n*2/7)<=1,'figures block allocation drift');
 }
}
assert.match(index,/const forecast=genSessionType!=='mixed'&&genSessionType!=='diagnostic-d0'&&\(q\.type==='matrix'\|\|q\.type==='analogy'\)/,'mixed and D0 modes must use the same four-option renderer for all families');
assert.match(index,/function makeGeneratorItem\(d,type,level,mixedBlock\)/,'mixed mode must select from the scheduled official block');
assert.match(index,/answer-format\.js/,'PWA must load the shared answer formatter');
assert.match(serviceWorker,/answer-format\.js/,'offline cache must include the shared answer formatter');
assert.match(index,/TUAnswerFormat\.formatTask\(item\)/,'all direct and mixed items must pass through the shared answer formatter');
assert.match(index,/const format=item=>TUAnswerFormat\.formatTask\(item\)/,'retry and error-review items must also use the shared formatter');
assert.match(index,/function mixedBlockSequence\(count\)/);
console.log(JSON.stringify({families:62,blocks:{data:15,math:27,figures:20},weights:'2:3:2',testedLengths:[7,14,21,40],uniformAnswerCard:true,overlap:0},null,2));
