'use strict';
const M03=require('./generator.js');
const MathGen=require('./curriculum-generator.js');
const Advanced=require('./advanced-generator.js');
const providers=[M03,MathGen,Advanced];
const target=150*30;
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
let seed=20270101;
const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
const used=new Map([...families.keys()].map(type=>[type,new Set()]));
let mixedFailure=null,issued=0;
for(let day=1;day<=30&&!mixedFailure;day++)for(let task=1;task<=150;task++){
 const types=[...families.keys()],type=types[Math.floor(random()*types.length)],pool=families.get(type),seen=used.get(type);
 if(seen.size>=pool.length){mixedFailure={day,task,type,error:'PARAMETER_SPACE_EXHAUSTED'};break;}
 let index=Math.floor(random()*pool.length),attempts=0;
 while(seen.has(index)&&attempts<pool.length){index=(index+1)%pool.length;attempts++;}
 if(attempts>=pool.length){mixedFailure={day,task,type,error:'PARAMETER_SPACE_EXHAUSTED'};break;}
 seen.add(index);issued++;
}
const result={targetPerFamily:target,days:30,tasksPerDay:150,families:families.size,perFamilyPassed:perFamily.filter(x=>!x.exhausted).length,perFamilyFailed:perFamily.filter(x=>x.exhausted).length,mixed:{issued,failed:!!mixedFailure,failure:mixedFailure},perFamily};
console.log(JSON.stringify(result,null,2));
