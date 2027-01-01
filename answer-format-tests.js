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
assert.deepEqual(scalar,['1.000','1.200','1.250','1.234']);
const coords=F.formatSet(['(1; 2)','(1.5; 2)','(-3; 4.25)','(0; 0)']);
assert.deepEqual(coords,['(1.00; 2.00)','(1.50; 2.00)','(-3.00; 4.25)','(0.00; 0.00)']);
assert.deepEqual(F.formatSet(['1/2','2/3','3/4','4/5']),['1/2','2/3','3/4','4/5'],'exact fractions remain exact');
console.log(JSON.stringify({providers:providers.length,families:providers.reduce((n,p)=>n+p.TYPES.length,0),generated,formatCases:numericSets,precision:'per-question maximum precision applied uniformly to all four numeric options',exactFractions:'preserved',mixedMode:'same formatter is applied at the shared UI generation boundary',result:'PASS'},null,2));
