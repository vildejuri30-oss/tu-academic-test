'use strict';
const assert=require('node:assert/strict');
const S=require('./spatial-package-generator.js');
assert.deepEqual(S.TYPES,['views','cube-rolling','painted-cube','hidden-figure','coordinate-geometry']);
const opposite=n=>n===1?6:n===6?1:n===2?5:n===5?2:n===3?4:3;
function roll(s,d){if(d==='E')return {...s,top:s.west,east:s.top,bottom:s.east,west:s.bottom};if(d==='W')return {...s,top:s.east,west:s.top,bottom:s.west,east:s.bottom};if(d==='N')return {...s,top:s.south,north:s.top,bottom:s.north,south:s.bottom};return {...s,top:s.north,south:s.top,bottom:s.south,north:s.bottom};}
function painted(a,b,c,k){if(k===3)return 8;if(k===2)return 4*((a-2)+(b-2)+(c-2));if(k===1)return 2*((a-2)*(b-2)+(a-2)*(c-2)+(b-2)*(c-2));return (a-2)*(b-2)*(c-2);}
const results=[];
for(const type of S.TYPES){
 const levels=[1,2,3].map(level=>S.candidates(type,level));
 const sets=levels.map(pool=>new Set(pool.map(q=>JSON.stringify([q.params,q.answer,q.choices.slice().sort()]))));
 for(let li=0;li<3;li++){
  const level=li+1,pool=levels[li];assert.equal(pool.length,1500,type+' capacity L'+level);assert.equal(sets[li].size,1500,type+' unique L'+level);
  for(const q of pool){
   const p=q.params;assert.equal(q.choices.length,3);assert.equal(new Set([q.answer,...q.choices]).size,4);assert.match(q.visual,/^<svg/);assert.match(q.question,/[?؟.]$/);
   if(type==='views'){
    const front=Array.from({length:p.cols},(_,c)=>Math.max(...p.heights.map(row=>row[c]))),side=p.heights.map(row=>Math.max(...row)),top=p.heights.map(row=>row.map(x=>x?1:0));
    const expected=p.view==='front'?front.join('-'):p.view==='side'?side.join('-'):top.map(r=>r.join('')).join('/');
    assert.equal(q.answer,expected);for(const n of p.heights.flat())assert.ok(q.visual.includes('stroke'));
   }
   if(type==='cube-rolling'){
    let s={top:p.initial.top,bottom:opposite(p.initial.top),north:p.initial.front,south:opposite(p.initial.front),east:p.initial.right,west:opposite(p.initial.right)};for(const d of p.path)s=roll(s,d);assert.equal(q.answer,String(s.top));assert.ok(!q.question.includes(p.path.join(' → ')),'roll directions must not be text-only');assert.match(q.visual,/<marker id=\"rollArrow\"/);assert.match(q.visual,/Kuuetahuline ristkujuline kuubi laotus/);for(let step=1;step<=p.path.length;step++)assert.ok(q.visual.includes('>'+step+'</text>'),'roll step '+step+' must be numbered on the net');
   }
   if(type==='painted-cube')assert.equal(Number(q.answer),painted(p.a,p.b,p.c,p.paintedFaces));
   if(type==='hidden-figure'){assert.equal(q.answer,['L-kujund','Siksak','U-kujund','Trepp'][p.target]);assert.ok(p.edges.length>=3);assert.ok(q.visual.includes('stroke'));}
   if(type==='coordinate-geometry'){
    let expected;if(p.operation===0)expected='('+p.x+'; '+(-p.y)+')';else if(p.operation===1)expected='('+(-p.x)+'; '+p.y+')';else if(p.operation===2)expected=String(Number(Math.sqrt((p.x2-p.x)**2+(p.y2-p.y)**2).toFixed(2)));else expected='('+(-p.x)+'; '+(-p.y)+')';assert.equal(q.answer,expected);
   }
  }
 }
 for(const [a,b] of [[0,1],[0,2],[1,2]])assert.equal([...sets[a]].filter(x=>sets[b].has(x)).length,0,type+' cross-level overlap');
 const state={},issued=new Set();for(let i=0;i<200;i++){const q=S.generate(state,{type,level:i%3+1,random:()=>((i%4)+.25)/4});assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(x=>x.value)).size,4);assert.equal(q.options[q.correctPosition].value,q.answer);assert.ok(q.difficulty.score>=0&&q.difficulty.score<=100);issued.add(q.semanticHash);}assert.equal(issued.size,200);
 results.push({type,capacity:4500,sampleUnique:issued.size,defects:0});
}
console.log(JSON.stringify({families:results.length,totalCapacity:22500,rows:results,crossLevelOverlap:0,answerAndVisualChecks:'PASS'},null,2));
