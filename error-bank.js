(function(){
'use strict';
const CLASSES=['concept','procedure','attention'];
function classify(attempt){
 if(attempt&&attempt.conceptError)return 'concept';
 if(attempt&&attempt.misconceptionFeedback)return 'procedure';
 return 'attention';
}
function normalizeTask(q){
 return {id:q.id||null,type:q.type||q.skill||null,level:q.level||null,question:q.question||'',options:(q.options||[]).map(o=>({value:String(o.value),label:String(o.label||o.value),svg:typeof o.svg==='string'?o.svg:null})),answer:String(q.answer),explanation:q.explanation||'',params:q.params||{},rule:q.rule||q.params?.rule||null,semanticHash:q.semanticHash||q.hash||null,parameterHash:q.paramHash||q.hash||null};
}
function add(bank,attempt,q){
 const task=normalizeTask(q),semanticHash=task.semanticHash;
 if(!semanticHash)throw new Error('ERROR_BANK_MISSING_SEMANTIC_HASH');
 let entry=(bank||[]).find(x=>x.semanticHash===semanticHash&&x.status==='pending');
 const now=attempt.answeredAt||new Date().toISOString();
 if(!entry){entry={id:'error-'+semanticHash,task,semanticHash,errorClass:classify(attempt),studentAnswer:{value:String(attempt.selected),label:(q.options||[]).find(o=>String(o.value)===String(attempt.selected))?.label||String(attempt.selected)},status:'pending',attemptCount:0,createdAt:now,lastAttemptAt:now};(bank||(bank=[])).push(entry);}
 entry.task=task;entry.errorClass=classify(attempt);entry.studentAnswer={value:String(attempt.selected),label:(q.options||[]).find(o=>String(o.value)===String(attempt.selected))?.label||String(attempt.selected)};entry.attemptCount=(entry.attemptCount||0)+1;entry.lastAttemptAt=now;entry.status='pending';
 return entry;
}
function resolve(bank,semanticHash,at){
 const entry=(bank||[]).find(x=>x.semanticHash===semanticHash&&x.status==='pending');
 if(!entry)return null;entry.status='resolved';entry.resolvedAt=at||new Date().toISOString();return entry;
}
function exportBank(bank){
 return (bank||[]).filter(x=>x.status==='pending').map(x=>({task:x.task,studentAnswer:x.studentAnswer,errorClass:x.errorClass,semanticHash:x.semanticHash}));
}
function pending(bank,type){
 return (bank||[]).filter(x=>x.status==='pending'&&(!type||x.task.type===type));
}
const api={CLASSES,classify,normalizeTask,add,resolve,export:exportBank,pending};
if(typeof module==='object'&&module.exports)module.exports=api;
if(typeof globalThis!=='undefined')globalThis.TUErrorBank=api;
})();
