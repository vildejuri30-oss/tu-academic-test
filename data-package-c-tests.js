'use strict';
const assert=require('node:assert/strict');
const DATA=require('./data-package-c-generator.js');
assert.deepEqual(DATA.TYPES,['conditional-share','table-missing','index-numbers','map-reading']);
const rows=[];
for(const type of DATA.TYPES){
 const levels=[1,2,3].map(level=>DATA.candidates(type,level)),sets=levels.map(pool=>new Set(pool.map(q=>JSON.stringify([q.params,q.answer,q.choices.slice().sort()]))));
 for(let l=0;l<3;l++){
  const pool=levels[l];assert.equal(pool.length,1500,type+' exact 1,500 tasks L'+(l+1));assert.equal(sets[l].size,1500);
  for(const q of pool){
   const p=q.params;assert.equal(q.choices.length,3);assert.equal(new Set([q.answer,...q.choices]).size,4);assert.ok(q.question.includes('<svg'));
   if(type==='conditional-share'){
    const [a,b,c,d]=[p.a,p.b,p.c,p.d];
    const expected=l===0?100*a/(a+b):l===1?100*a/(a+c):100*a/(a+b)-100*c/(c+d);
    assert.equal(Number(q.answer),Number(expected.toFixed(2)));
    for(const n of [a,b,a+b,c,d,c+d])assert.ok(q.question.includes('>'+n+'<'));
   }
   if(type==='table-missing'){
    assert.equal(Number(q.answer),l===0?p.d:l===1?Number((100*p.d/(p.c+p.d)).toFixed(2)):Number(((p.a+p.b+p.c+p.d)/4).toFixed(2)));
    for(const n of [p.a,p.b,p.c,p.d,p.c+p.d])assert.ok(q.question.includes(String(n)));
   }
   if(type==='index-numbers'){
    const expected=l===0?p.base*p.index1*p.unit/100:l===1?p.index2:l===2?p.index2-p.index1:null;
    assert.equal(Number(q.answer),Number(expected.toFixed(2)));
    for(const n of [100,p.index1,p.index2])assert.ok(q.question.includes('>'+n+'<'));
   }
   if(type==='map-reading'){
    const dx=p.x2-p.x1,dy=p.y2-p.y1;
    const expected=l===0?Math.sqrt(dx*dx+dy*dy)*p.scale:l===1?null:Math.abs(dx)*Math.abs(dy)*p.scale*p.scale;
    if(l!==1)assert.equal(Number(q.answer),Number(expected.toFixed(2)));
    assert.ok(q.question.includes('cx="'+(100+p.x1*40)+'"'));
    assert.ok(q.question.includes('cx="'+(100+p.x2*40)+'"'));
   }
  }
 }
 for(const [a,b] of [[0,1],[0,2],[1,2]])assert.equal([...sets[a]].filter(x=>sets[b].has(x)).length,0,type+' cross-level overlap');
 const state={},issued=new Set();
 for(let i=0;i<200;i++){const q=DATA.generate(state,{type,level:i%3+1,random:()=>((i%4)+.2)/4});assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(x=>x.value)).size,4);assert.equal(q.options[q.correctPosition].value,q.answer);assert.ok(q.difficulty.score>=0&&q.difficulty.score<=100);issued.add(q.semanticHash);}
 assert.equal(issued.size,200);
 rows.push({type,capacity:4500,sampleUnique:issued.size,defects:0});
}
console.log(JSON.stringify({families:rows.length,totalCapacity:18000,rows,crossLevelOverlap:0,svgAndAnswerChecks:'PASS'},null,2));
