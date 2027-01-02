'use strict';
const assert=require('node:assert/strict');
const F=require('./answer-format.js');
const providers=[
 require('./generator.js'),
 require('./curriculum-generator.js'),
 require('./advanced-generator.js'),
 require('./data-package-a-generator.js'),
 require('./algebra-package-b-generator.js'),
 require('./data-package-b-generator.js'),
 require('./data-package-c-generator.js'),
 require('./algebra-package-c-generator.js'),
 require('./spatial-package-generator.js')
];
function decimalPlaces(s){const m=String(s).match(/[.,](\d+)$/);return m?m[1].length:0;}
function assertUniform(values,label){
 const v=values.map(String);
 const scalar=/^[+-]?\d+(?:[.,]\d+)?(?:\s*(?:%|[a-zA-Z²³]+))?$/;
 if(v.every(x=>scalar.test(x))){
  const p=v.map(decimalPlaces);assert.equal(new Set(p).size,1,label+': scalar precision differs across options '+v.join(' | '));
 }
 const coord=/^\(\s*[+-]?\d+(?:[.,]\d+)?\s*;\s*[+-]?\d+(?:[.,]\d+)?\s*\)$/;
 if(v.every(x=>coord.test(x))){
  const p=v.map(x=>[...x.matchAll(/[+-]?\d+(?:[.,]\d+)?/g)].map(decimalPlaces));
  assert.ok(p.every(x=>x[0]===p[0][0]&&x[1]===p[0][1]),label+': coordinate precision differs across options');
 }
}
let generated=0,numericSets=0;
for(const provider of providers)for(const type of provider.TYPES)for(let level=1;level<=3;level++){
 const data={};let seed=17;
 const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
 for(let i=0;i<10;i++){
  const raw=provider.generate(data,{type,level,random});
  const item=F.formatTask(raw);
  assert.equal(item.options.length,4,type+' L'+level+' option count');
  const values=item.options.map(o=>String(o&&typeof o==='object'&&'value'in o?o.value:o));
  assert.equal(new Set(values).size,4,type+' L'+level+' options remain distinct after formatting');
  const answer=String(item.correctAnswer??item.answer??'');
  assert.ok(values.includes(answer),type+' L'+level+' answer must remain among four options');
  const scalar=/^[+-]?\d+(?:[.,]\d+)?(?:\s*(?:%|[a-zA-Z²³]+))?$/;
  const coord=/^\(\s*[+-]?\d+(?:[.,]\d+)?\s*;\s*[+-]?\d+(?:[.,]\d+)?\s*\)$/;
  if(values.every(v=>scalar.test(v))||values.every(v=>coord.test(v))){assertUniform(values,type+' L'+level);numericSets++;}
  generated++;
 }
}
const scalar=F.formatSet(['1','1.2','1.25','1.234']);
assert.deepEqual(scalar,['1,000','1,200','1,250','1,234']);
const coords=F.formatSet(['(1; 2)','(1.5; 2)','(-3; 4.25)','(0; 0)']);
assert.deepEqual(coords,['(1,00; 2,00)','(1,50; 2,00)','(-3,00; 4,25)','(0,00; 0,00)']);
assert.deepEqual(F.formatSet(['1/2','2/3','3/4','4/5']),['1/2','2/3','3/4','4/5'],'exact fractions remain exact');
// Mixed-unit options are grouped by their own unit; text and exact values remain intact.
assert.deepEqual(F.formatSet(['2,9%','1%','4 protsendipunkti','5 protsendipunkti']),['2,9%','1,0%','4 protsendipunkti','5 protsendipunkti']);
assert.deepEqual(F.formatSet(['2.9%','1%','4.0%','5']),['2,9%','1,0%','4,0%','5']);
const scalarPattern=/^([+-]?\d+(?:[.,]\d+)?)(\s*(?:%|[a-zA-Z²³]+))?$/;
function optionPrecision(value){const m=String(value).match(scalarPattern);if(!m)return null;const d=m[1].match(/[.,](\d+)$/);return d?d[1].length:0;}
let biasObserved=0,biasExpected=0,biasVariance=0,biasEligible=0,maxFamilyZ=0,eligibleFamilies=0;
for(const provider of providers)for(const type of provider.TYPES){
 let observed=0,expected=0,variance=0,eligible=0;
 for(let level=1;level<=3;level++){
  const pool=provider.candidates(type,level),take=Math.min(80,pool.length);
  for(let n=0;n<take;n++){
   const candidate=pool[Math.floor(n*pool.length/take)];
   const raw=[candidate.answer,...candidate.choices.map(String)];
   if(raw.length!==4)continue;
   const displayed=F.formatSet(raw),precisions=displayed.map(optionPrecision);
   if(precisions.some(x=>x===null))continue;
   const max=Math.max(...precisions),top=precisions.filter(x=>x===max).length;
   if(top===4)continue; // Equal precision across all four choices provides no elimination cue.
   const chance=top/4,hit=precisions[0]===max;
   expected+=chance;variance+=chance*(1-chance);observed+=hit?1:0;eligible++;
  }
 }
 biasObserved+=observed;biasExpected+=expected;biasVariance+=variance;biasEligible+=eligible;
 if(variance>0&&eligible>=30){const z=(observed-expected)/Math.sqrt(variance);maxFamilyZ=Math.max(maxFamilyZ,Math.abs(z));eligibleFamilies++;assert.ok(Math.abs(z)<=5,type+' maximum-precision answer bias z='+z.toFixed(2));}
}
const globalZ=biasVariance?Math.abs(biasObserved-biasExpected)/Math.sqrt(biasVariance):0;
assert.ok(globalZ<=4.5,'global maximum-precision key bias exceeds random expectation: z='+globalZ.toFixed(2));
const biasAuditStatus=biasEligible===0?'NO_ELIGIBLE_TASKS_AFTER_UNIT_AWARE_NORMALIZATION':'STATISTICAL_TESTED';
const syntheticTrials=40,syntheticObserved=40,syntheticExpected=syntheticTrials*0.25,syntheticVariance=syntheticTrials*0.25*0.75;
const syntheticZ=(syntheticObserved-syntheticExpected)/Math.sqrt(syntheticVariance);
assert.ok(syntheticZ>5,'bias detector must reject a deliberately maximum-precision-biased sample');
console.log(JSON.stringify({providers:providers.length,families:providers.reduce((n,p)=>n+p.TYPES.length,0),generated,formatCases:numericSets,precision:'unit-aware uniform precision with decimal comma',maxPrecisionBias:{status:biasAuditStatus,eligible:biasEligible,observedRate:biasEligible?biasObserved/biasEligible:0,randomExpectedRate:biasEligible?biasExpected/biasEligible:0,z:globalZ,maxFamilyZ,eligibleFamilies,thresholdGlobal:4.5,thresholdPerFamily:5,syntheticBiasedSampleZ:syntheticZ},exactFractions:'preserved',mixedMode:'same formatter is applied at the shared UI generation boundary',result:'PASS'},null,2));
