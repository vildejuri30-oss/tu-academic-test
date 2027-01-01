'use strict';
const assert=require('node:assert/strict');
const DATA=require('./data-package-a-generator.js');
const types=DATA.TYPES,rows=[];
assert.deepEqual(types,['truncated-axis','dual-axis','percent-point','scale-claim']);
for(const type of types){
 let total=0,invalid=0,seen=new Set(),answers=new Set();
 for(let level=1;level<=3;level++){
  const pool=DATA.candidates(type,level);total+=pool.length;
  assert.ok(pool.length>=1500,type+' L'+level+' candidate capacity '+pool.length);
  for(const item of pool){
   const key=JSON.stringify([type,item.params,item.answer,item.choices.slice().sort()]);
   if(seen.has(key))invalid++;seen.add(key);answers.add(item.answer);
   assert.equal(item.choices.length,3);
   assert.equal(new Set([item.answer,...item.choices]).size,4);
   assert.ok(item.question.includes('<svg'),type+' must render SVG evidence');
   if(type==='truncated-axis'){
    assert.ok(item.question.includes('>'+item.params.base+'<')&&item.question.includes('>'+item.params.after+'<'));
    assert.equal(Number(item.answer.replace(',','.')),Number((100*item.params.delta/item.params.base).toFixed(1)));
   }
   if(type==='dual-axis'){
    assert.ok(item.question.includes('>'+item.params.rightValue+'<'));
    assert.ok(item.question.includes('>'+item.params.leftValue+'<'));
    assert.equal(item.answer,String(item.params.rightValue));
   }
   if(type==='percent-point'){
    assert.ok(item.question.includes(String(item.params.sampleSize)));
    assert.ok(item.question.includes(String(item.params.startCount)));
    assert.ok(item.question.includes(String(item.params.endCount)));
    assert.equal(item.params.endShare-item.params.startShare,item.params.changePoints);
    assert.equal(Number.isInteger(item.params.sampleSize)&&Number.isInteger(item.params.startCount)&&Number.isInteger(item.params.endCount),true);
    assert.equal(item.params.sampleSize%200,0,'percent-point sample size supports half-percentage-point shares with integer counts');
    assert.ok(item.params.startShare%0.5===0&&item.params.changePoints%0.5===0,'shares and changes use half-point increments');
    assert.ok(item.options.every(option=>/^[-+]?\\d+,\\d\\s*(?:%|protsendipunkti)$/.test(option.value)),'all four percent-point options must display one decimal place with decimal comma');
    assert.ok(/^[-+]?\\d+,\\d\\s*protsendipunkti$/.test(item.answer),'correct answer must also use decimal-comma notation');
   }
   if(type==='scale-claim'){
    assert.ok(item.question.includes('>'+item.params.count+'<'));
    assert.ok(item.question.includes('>'+item.params.otherCount+'<'));
    assert.equal(item.answer,item.params.missing?'Andmeid ei piisa':item.params.moreThanHalf?'Jah':'Ei');
    if(item.params.missing){assert.equal(item.params.total,null);assert.equal(item.params.unclassified,null);}else{assert.equal(item.params.total,item.params.count+item.params.otherCount+item.params.unclassified);}
   }
  }
 }
 assert.equal(invalid,0,type+' duplicate semantic tasks');
 assert.ok(total>=4500,type+' total capacity');
 const data={};const issued=new Set();
 for(let n=0;n<200;n++){
  const q=DATA.generate(data,{type,level:(n%3)+1});
  assert.equal(q.options.length,4);
  assert.equal(new Set(q.options.map(x=>x.value)).size,4);
  assert.equal(q.options[q.correctPosition].value,q.answer);
  assert.ok(q.difficulty&&q.difficulty.score>=0&&q.difficulty.score<=100);
  issued.add(q.semanticHash);
 }
 assert.equal(issued.size,200);
 rows.push({type,capacity:total,perLevel:[1,2,3].map(l=>DATA.candidates(type,l).length),answers:[...answers],issuedUnique:issued.size,defects:invalid});
}
for(const type of types){const levelSets=[1,2,3].map(level=>new Set(DATA.candidates(type,level).map(item=>JSON.stringify([item.question,String(item.answer),item.choices.slice().sort()]))));for(const [a,b] of [[0,1],[0,2],[1,2]]){const overlap=[...levelSets[a]].filter(key=>levelSets[b].has(key)).length;assert.equal(overlap,0,type+' exact rendered cross-level overlap L'+(a+1)+'/L'+(b+1));}}
assert.ok(DATA.candidates('scale-claim',1).some(x=>x.answer==='Andmeid ei piisa'));
console.log(JSON.stringify({families:rows.length,totalCapacity:rows.reduce((s,x)=>s+x.capacity,0),rows,svgDataIntegrity:'PASS',optionContracts:'PASS'},null,2));
