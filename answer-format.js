/* Canonical answer-option formatting shared by every active provider and mixed mode. */
(function(root){
'use strict';
const scalar=/^([+-]?\d+(?:[.,]\d+)?)(\s*(?:%|[a-zA-Z²³]+))?$/;
const coordinate=/^\(\s*([+-]?\d+(?:[.,]\d+)?)\s*;\s*([+-]?\d+(?:[.,]\d+)?)\s*\)$/;
const fraction=/^[+-]?\d+\s*\/\s*[+-]?\d+$/;
function decimals(token){const m=String(token).match(/[.,](\d+)$/);return m?m[1].length:0;}
function fixed(token,precision){const n=Number(String(token).replace(',','.'));if(!Number.isFinite(n))return String(token);return n.toFixed(precision);}
function formatSet(values){
 const strings=values.map(v=>String(v)),out=strings.slice(),groups=new Map();
 strings.forEach((value,index)=>{
  const match=value.match(scalar);if(!match)return;
  const unit=(match[2]||'').trim().toLowerCase();
  if(!groups.has(unit))groups.set(unit,[]);
  groups.get(unit).push({index,number:match[1],suffix:match[2]||''});
 });
 for(const group of groups.values()){
  if(group.length<2)continue;
  const precision=Math.min(8,Math.max(...group.map(x=>decimals(x.number))));
  for(const item of group)out[item.index]=fixed(item.number,precision).replace('.',',')+item.suffix;
 }
 if(strings.every(v=>coordinate.test(v))){
  const parsed=strings.map(v=>v.match(coordinate));
  const precision=Math.min(8,Math.max(...parsed.flatMap(m=>[decimals(m[1]),decimals(m[2])])));
  return parsed.map(m=>'('+fixed(m[1],precision).replace('.',',')+'; '+fixed(m[2],precision).replace('.',',')+')');
 }
 return out;
}
function formatTask(task){
 if(!task||!Array.isArray(task.options)||task.options.length!==4)return task;
 const values=task.options.map(o=>o&&typeof o==='object'&&'value'in o?o.value:o);
 const formatted=formatSet(values);
 const options=task.options.map((o,i)=>o&&typeof o==='object'&&'value'in o
  ?{...o,value:formatted[i],label:formatSet(task.options.map(x=>String(x&&typeof x==='object'&&'label'in x?x.label:(x&&typeof x==='object'&&'value'in x?x.value:x))))[i]}
  :formatted[i]);
 const result={...task,options};
 const correct=String(task.correctAnswer??task.answer??'');
 const at=values.findIndex(v=>String(v)===correct);
 if(at>=0){if('correctAnswer'in task)result.correctAnswer=formatted[at];if('answer'in task)result.answer=formatted[at];}
 return result;
}
const api=Object.freeze({formatSet,formatTask,version:'1.0'});
if(typeof module==='object'&&module.exports)module.exports=api;
if(root)root.TUAnswerFormat=api;
})(typeof globalThis!=='undefined'?globalThis:null);
