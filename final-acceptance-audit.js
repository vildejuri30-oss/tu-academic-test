'use strict';
const M03=require('./generator.js'),MathGen=require('./curriculum-generator.js'),Advanced=require('./advanced-generator.js'),Data=require('./data-package-a-generator.js'),Algebra=require('./algebra-package-b-generator.js'),DataB=require('./data-package-b-generator.js'),DataC=require('./data-package-c-generator.js'),AlgebraC=require('./algebra-package-c-generator.js'),Spatial=require('./spatial-package-generator.js');
const AnswerFormat=require('./answer-format.js');
const providers=[['M03',M03],['Math',MathGen],['Advanced',Advanced],['Data',Data],['Algebra',Algebra],['Data B',DataB],['Data C',DataC],['Algebra C',AlgebraC],['Spatial',Spatial]],TARGET=4; // Four draws exercise the full four-position answer bag; pool-wide defects are checked separately.
const rows=[];
for(const [providerName,provider] of providers)for(const type of provider.TYPES){
 const candidates=[1,2,3].flatMap(level=>provider.candidates(type,level));
 const signature=item=>{const params={...(item.params||{})};for(const key of ['ask','phr','phrase','wording','formulation','askText','level'])delete params[key];if(type==='numeric-sequence')delete params.variant;return JSON.stringify([type,params,String(item.answer),item.choices.map(String).sort()]);};
 const unique=[...new Map(candidates.map(item=>[signature(item),item])).values()];
 const sample=unique.slice(0,TARGET),sampleHashes=sample.map(signature),sampleUnique=new Set(sampleHashes).size;
 const candidateDefects=candidates.filter(item=>item.choices.length!==3||new Set([String(item.answer),...item.choices.map(String)]).size!==4).length;
 const data={};const positions=[0,0,0,0];let generated=0,generatedDefects=0;
 for(let i=0;i<TARGET;i++){
  const item=AnswerFormat.formatTask(provider.generate(data,{type,level:(i%3)+1,random:()=>((i%4)+0.25)/4}));generated++;
  if(!Number.isInteger(item.correctPosition)||item.correctPosition<0||item.correctPosition>3||item.options.length!==4||new Set(item.options.map(o=>String(o.value))).size!==4||String(item.options[item.correctPosition].value)!==String(item.answer))generatedDefects++;
  else positions[item.correctPosition]++;
 }
 const positionSpread=Math.max(...positions)-Math.min(...positions);
 rows.push({provider:providerName,type,semanticCapacity:unique.length,sampleSize:sample.length,sampleUnique,positions,candidateDefects,generatedDefects,generated,positionSpread});
}
const exhaustion=require('./exhaustion-audit.js');
const failed=rows.filter(x=>(x.type==='ligikaudu'&&x.semanticCapacity<4500)||x.sampleUnique!==x.sampleSize||x.candidateDefects||x.generatedDefects||x.generated!==TARGET||x.positionSpread>0);
const result={families:rows.length,targetSamplePerFamily:TARGET,passed:rows.length-failed.length,failed:failed.length,rows};
console.log('FINAL_ACCEPTANCE_TABLE='+JSON.stringify(result));
if(failed.length)process.exitCode=1;
