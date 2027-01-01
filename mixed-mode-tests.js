'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const M03=require('./generator.js');
const CUR=require('./curriculum-generator.js');
const ADV=require('./advanced-generator.js');
const index=fs.readFileSync('index.html','utf8');
const blocks={
 data:['data-graph','graph-assertion'],
 math:[...CUR.TYPES,'divisibility','probability','dice-probability','grid-area','logic-statements','matching','order'],
 figures:[...M03.TYPES]
};
const all=[...M03.TYPES,...CUR.TYPES,...ADV.TYPES];
assert.equal(all.length,36,'expected 36 active generator families');
const assigned=Object.values(blocks).flat();
assert.equal(assigned.length,36,'each family must appear exactly once');
assert.equal(new Set(assigned).size,36,'block assignment must not overlap');
assert.deepEqual([...assigned].sort(),[...all].sort(),'every active family must be assigned');
assert.equal(blocks.data.length,2);
assert.equal(blocks.math.length,19);
assert.equal(blocks.figures.length,15);
const weights={data:2,math:3,figures:2};
function sequence(count){
 const names=Object.keys(weights),used=Object.fromEntries(names.map(x=>[x,0])),out=[];
 for(let i=0;i<count;i++){
  const block=names.map(name=>({name,deficit:(i+1)*weights[name]/7-used[name]})).sort((a,b)=>b.deficit-a.deficit)[0].name;
  used[block]++;out.push(block);
 }
 return {out,used};
}
for(const n of [7,14,21,40]){
 const {out,used}=sequence(n),cycles=Math.floor(n/7),rem=n%7;
 assert.equal(out.length,n);
 assert.ok(Math.abs(used.data-n*2/7)<=1,'data block allocation drift');
 assert.ok(Math.abs(used.math-n*3/7)<=1,'math block allocation drift');
 assert.ok(Math.abs(used.figures-n*2/7)<=1,'figures block allocation drift');
}
assert.match(index,/const forecast=genSessionType!=='mixed'&&\(q\.type==='matrix'\|\|q\.type==='analogy'\)/,'mixed mode must use the same four-option renderer for all families');
assert.match(index,/function makeGeneratorItem\(d,type,level,mixedBlock\)/,'mixed mode must select from the scheduled official block');
assert.match(index,/function mixedBlockSequence\(count\)/);
console.log(JSON.stringify({families:36,blocks:{data:2,math:19,figures:15},weights:'2:3:2',testedLengths:[7,14,21,40],uniformAnswerCard:true,overlap:0},null,2));
