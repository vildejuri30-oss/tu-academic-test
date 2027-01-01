'use strict';
const scalar=/^([+-]?\d+(?:[.,]\d+)?)(\s*(?:%|[a-zA-Z²³]+))?$/;
const coordinate=/^\(\s*([+-]?\d+(?:[.,]\d+)?)\s*;\s*([+-]?\d+(?:[.,]\d+)?)\s*\)$/;
function decimals(s){const m=String(s).match(/[.,](\d+)$/);return m?m[1].length:0;}
function fixed(s,p){const n=Number(String(s).replace(',','.'));return Number.isFinite(n)?n.toFixed(p):String(s);}
function formatSet(values){const v=values.map(String);if(v.every(x=>scalar.test(x))){const m=v.map(x=>x.match(scalar)),units=m.map(x=>x[2]||'');if(new Set(units).size!==1)return v;const p=Math.min(8,Math.max(...m.map(x=>decimals(x[1]))));return m.map(x=>fixed(x[1],p)+(x[2]||''));}if(v.every(x=>coordinate.test(x))){const m=v.map(x=>x.match(coordinate)),p=Math.min(8,Math.max(...m.flatMap(x=>[decimals(x[1]),decimals(x[2])] )));return m.map(x=>'('+fixed(x[1],p)+'; '+fixed(x[2],p)+')');}return v;}
function formatTask(task){if(!task||!Array.isArray(task.options)||task.options.length!==4)return task;const original=task.options.map(o=>String(o&&typeof o==='object'&&'value'in o?o.value:o)),formatted=formatSet(original);const options=task.options.map((o,i)=>{if(o&&typeof o==='object'&&'value'in o){const label=String(o.label??o.value);return {...o,value:formatted[i],label:label===original[i]?formatted[i]:label};}return formatted[i];});const result={...task,options};const answer=String(task.correctAnswer??task.answer??'');const at=original.indexOf(answer);if(at>=0){if('correctAnswer'in task)result.correctAnswer=formatted[at];if('answer'in task)result.answer=formatted[at];}return result;}
const api=Object.freeze({formatSet,formatTask});
if(typeof module==='object'&&module.exports)module.exports=api;
if(typeof globalThis!=='undefined')globalThis.TUAnswerFormat=api;
