'use strict';
const assert=require('node:assert/strict');
const F=require('./answer-format.js');
assert.strictEqual(globalThis.TUAnswerFormat,F,'browser global API must be exposed for the PWA');
const providers=[require('./generator.js'),require('./curriculum-generator.js'),require('./advanced-generator.js'),require('./data-package-a-generator.js'),require('./algebra-package-b-generator.js'),require('./data-package-b-generator.js'),require('./data-package-c-generator.js'),require('./algebra-package-c-generator.js'),require('./spatial-package-generator.js')];
function precision(s){const m=String(s).match(/[.,](\d+)$/);return m?m[1].length:0;}
function audit(values,label){const v=values.map(String),scalar=/^[+-]?\d+(?:[.,]\d+)?(?:\s*(?:%|[a-zA-Z²³]+))?$/,coord=/^\(\s*[+-]?\d+(?:[.,]\d+)?\s*;\s*[+-]?\d+(?:[.,]\d+)?\s*\)$/;if(v.every(x=>scalar.test(x)))assert.equal(new Set(v.map(precision)).size,1,label+' scalar precision');if(v.every(x=>coord.test(x))){const p=v.map(x=>[...x.matchAll(/[+-]?\d+(?:[.,]\d+)?/g)].map(precision));assert.ok(p.every(x=>x[0]===p[0][0]&&x[1]===p[0][1]),label+' coordinate precision');}}
let generated=0,numericSets=0;
for(const provider of providers)for(const type of provider.TYPES)for(let level=1;level<=3;level++){
 const pool=provider.candidates(type,level);assert.ok(pool.length>0,type+' L'+level+' pool');
 for(const candidate of pool.slice(0,3)){
  const answer=String(candidate.answer),raw={answer,options:[answer,...candidate.choices.map(String)].map(value=>({value,label:value}))},item=F.formatTask(raw);
  assert.equal(item.options.length,4,type+' option count');const values=item.options.map(o=>String(o.value));assert.equal(new Set(values).size,4,type+' distinct formatted options');assert.ok(values.includes(String(item.answer)),type+' answer matches formatted option');audit(values,type+' L'+level);
  if(values.every(x=>/^[+-]?\d+(?:[.,]\d+)?(?:\s*(?:%|[a-zA-Z²³]+))?$/.test(x))||values.every(x=>/^\(\s*[+-]?\d+(?:[.,]\d+)?\s*;\s*[+-]?\d+(?:[.,]\d+)?\s*\)$/.test(x)))numericSets++;
  generated++;
 }
}
assert.deepEqual(F.formatSet(['1','1.2','1.25','1.234']),['1.000','1.200','1.250','1.234']);
assert.deepEqual(F.formatSet(['(1; 2)','(1.5; 2)','(-3; 4.25)','(0; 0)']),['(1.00; 2.00)','(1.50; 2.00)','(-3.00; 4.25)','(0.00; 0.00)']);
assert.deepEqual(F.formatSet(['1/2','2/3','3/4','4/5']),['1/2','2/3','3/4','4/5']);
console.log(JSON.stringify({providers:providers.length,families:providers.reduce((n,p)=>n+p.TYPES.length,0),candidateCases:generated,numericSets,precision:'uniform within each four-option task',fractions:'exact and unchanged',mixedMode:'shared UI boundary statically checked by mixed-mode-tests.js',result:'PASS'},null,2));
