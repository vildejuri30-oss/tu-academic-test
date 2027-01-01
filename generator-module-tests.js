'use strict';
const fs=require('fs');
const assert=require('assert');
const moduleSource=fs.readFileSync(__dirname+'/generator-module.js','utf8');
const M03Generator=require('./generator.js');
const TUCurriculumGenerator=require('./curriculum-generator.js');
const TUAdvancedGenerator=require('./advanced-generator.js');
const TUGeneratorModule=require('./generator-module.js');
const api=TUGeneratorModule.create({m03:M03Generator,math:TUCurriculumGenerator,advanced:TUAdvancedGenerator});
const expected=14+12+9;
assert.strictEqual(api.types.length,expected);
assert.strictEqual(TUGeneratorModule.hash({b:2,a:1}),TUGeneratorModule.hash({a:1,b:2}),'canonical hash must ignore object key order');
const wordingProvider={TYPES:['wording-probe'],candidates:()=>[
 {type:'wording-probe',level:1,params:{n:12,phr:0},question:'First wording',answer:'12',choices:['10','11','13'],explanation:'x'},
 {type:'wording-probe',level:1,params:{n:12,phr:1},question:'Second wording',answer:'12',choices:['10','11','13'],explanation:'x'}
]};
const wordingA=TUGeneratorModule.create({probe:wordingProvider},{random:()=>0}).generate('wording-probe',1);
const wordingB=TUGeneratorModule.create({probe:wordingProvider},{random:()=>0.99}).generate('wording-probe',1);
assert.notStrictEqual(wordingA.hashes.parameter,wordingB.hashes.parameter,'parameter hash retains wording selector');
assert.strictEqual(wordingA.hashes.semantic,wordingB.hashes.semantic,'semantic hash ignores wording-only selector');
let generated=0,failures=[];
for(const provider of [M03Generator,TUCurriculumGenerator,TUAdvancedGenerator]){
 for(const type of provider.TYPES)for(let level=1;level<=3;level++){
  try{
   const item=api.generate(type,level);
   assert.strictEqual(item.type,type);
   assert.strictEqual(item.level,level);
   assert.strictEqual(typeof item.question,'string');
   assert.strictEqual(typeof item.correctAnswer,'string');
   assert.strictEqual(typeof item.explanation,'string');
   assert.strictEqual(item.options.length,4);
   assert.strictEqual(new Set(item.options.map(o=>o.value)).size,4);
   assert(item.options.some(o=>o.value===item.correctAnswer));
   assert(item.hashes.parameter&&item.hashes.semantic);
   assert.doesNotThrow(()=>JSON.stringify(item));
   generated++;
  }catch(error){failures.push({type,level,error:String(error)});}
 }
}
const executableSource=moduleSource.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm,'');
const forbidden=/\b(?:localStorage|document|window|generatorJournal|curriculumGeneratorJournal|advancedGeneratorJournal)\b/;
const hasForbidden=forbidden.test(executableSource);
assert.strictEqual(hasForbidden,false,'portable module contains UI/storage/journal dependency');
assert.strictEqual(failures.length,0,JSON.stringify(failures));
console.log(JSON.stringify({families:api.types.length,levels:3,cases:generated,contractFailures:failures.length,forbiddenDependencyMatches:hasForbidden?1:0,commonJsProviders:3,hashCanonicalization:'PASS',wordingIndependentSemanticHash:'PASS',storageKey:'unchanged by this module',result:'PASS'},null,2));
