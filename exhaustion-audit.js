'use strict';
const M03=require('./generator.js');
const MathGen=require('./curriculum-generator.js');
const Advanced=require('./advanced-generator.js');
const Data=require('./data-package-a-generator.js');
const Algebra=require('./algebra-package-b-generator.js');
const DataB=require('./data-package-b-generator.js');
const DataC=require('./data-package-c-generator.js');
const AlgebraC=require('./algebra-package-c-generator.js');
const Spatial=require('./spatial-package-generator.js');
const providers=[M03,MathGen,Advanced,Data,Algebra,DataB,DataC,AlgebraC,Spatial];
const target=150*30; // 4,500 semantic tasks per family and in mixed mode.
const families=new Map();
for(const provider of providers)for(const type of provider.TYPES){
 const items=[1,2,3].flatMap(level=>provider.candidates(type,level));
 const signature=item=>{
  const params={...(item.params||{})};
  for(const key of ['ask','phr','phrase','wording','formulation','askText','level'])delete params[key];
  if(type==='numeric-sequence')delete params.variant;
  return JSON.stringify([type,params,String(item.answer),item.choices.map(String).sort()]);
 };
 const unique=[...new Map(items.map(item=>[signature(item),item])).values()];
 families.set(type,unique);
}
const perFamily=[...families].map(([type,pool])=>({type,capacity:pool.length,issued:Math.min(target,pool.length),exhausted:pool.length<target,exhaustionAt:pool.length<target?pool.length+1:null}));
const combined=[];
for(const [type,pool] of families)for(let index=0;index<pool.length;index++)combined.push({type,index});
let seed=20270101;
const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
const mixedSeen=new Set();
let mixedFailure=null,issued=0;
for(let day=1;day<=30&&!mixedFailure;day++)for(let task=1;task<=150;task++){
 if(mixedSeen.size>=combined.length){mixedFailure={day,task,error:'PARAMETER_SPACE_EXHAUSTED'};break;}
 let index=Math.floor(random()*combined.length),attempts=0;
 while(mixedSeen.has(index)&&attempts<combined.length){index=(index+1)%combined.length;attempts++;}
 if(attempts>=combined.length){mixedFailure={day,task,error:'PARAMETER_SPACE_EXHAUSTED'};break;}
 mixedSeen.add(index);issued++;
}
const result={targetPerFamily:target,days:30,tasksPerDay:150,families:families.size,perFamilyPassed:perFamily.filter(x=>!x.exhausted).length,perFamilyFailed:perFamily.filter(x=>x.exhausted).length,mixed:{capacity:combined.length,issued,uniqueIssued:mixedSeen.size,failed:!!mixedFailure,failure:mixedFailure},perFamily};
console.log(JSON.stringify(result,null,2));
