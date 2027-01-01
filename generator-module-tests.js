'use strict';
const fs=require('fs');
const vm=require('vm');
const assert=require('assert');
const moduleSource=fs.readFileSync(__dirname+'/generator-module.js','utf8');
const providerFiles=['generator.js','curriculum-generator.js','advanced-generator.js'];
const context={Math,Date,Map,Set,JSON,Object,Array,String,Number,Error,TypeError,RangeError,console};
context.globalThis=context;
context.window=context;
vm.createContext(context);
for(const file of providerFiles)vm.runInContext(fs.readFileSync(__dirname+'/'+file,'utf8'),context,{filename:file});
vm.runInContext(moduleSource,context,{filename:'generator-module.js'});
const api=context.TUGeneratorModule.create({m03:context.M03Generator,math:context.TUCurriculumGenerator,advanced:context.TUAdvancedGenerator});
const expected=14+12+9;
assert.strictEqual(api.types.length,expected);
let generated=0,failures=[];
for(const provider of [context.M03Generator,context.TUCurriculumGenerator,context.TUAdvancedGenerator]){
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
console.log(JSON.stringify({families:api.types.length,levels:3,cases:generated,contractFailures:failures.length,forbiddenDependencyMatches:hasForbidden?1:0,storageKey:'unchanged by this module',result:'PASS'},null,2));
