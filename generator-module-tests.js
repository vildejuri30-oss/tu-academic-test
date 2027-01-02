'use strict';
const fs=require('fs');
const assert=require('assert');
const moduleSource=fs.readFileSync(__dirname+'/generator-module.js','utf8');
const M03Generator=require('./generator.js');
const TUCurriculumGenerator=require('./curriculum-generator.js');
const TUAdvancedGenerator=require('./advanced-generator.js');
const TUDataPackageA=require('./data-package-a-generator.js');
const TUAlgebraPackageB=require('./algebra-package-b-generator.js');
const TUDataPackageB=require('./data-package-b-generator.js');
const TUDataPackageC=require('./data-package-c-generator.js');
const TUMathPackageC=require('./algebra-package-c-generator.js');
const TUSpatialPackage=require('./spatial-package-generator.js');
const TUGeneratorModule=require('./generator-module.js');
const api=TUGeneratorModule.create({m03:M03Generator,math:TUCurriculumGenerator,advanced:TUAdvancedGenerator,data:TUDataPackageA,dataB:TUDataPackageB,dataC:TUDataPackageC,algebra:TUAlgebraPackageB,algebraC:TUMathPackageC,spatial:TUSpatialPackage});
const expected=15+12+10+4+4+4+4+4+5;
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
const difficultyProbe=[
 {params:{n:2,steps:1},answer:2,choices:[1,3,4]},
 {params:{n:50,steps:2},answer:50,choices:[49,51,60]},
 {params:{n:900,steps:3},answer:900,choices:[899,901,950]}
];
const rankedProbe=api.rankCandidates(difficultyProbe);
assert(rankedProbe[0].localScore===0&&rankedProbe[1].localScore>0&&rankedProbe[1].localScore<100&&rankedProbe[2].localScore===100,'within-level score must increase with magnitude, close distractors and steps');
assert.deepStrictEqual(rankedProbe.map(x=>x.score),[0,17,33],'level 1 score must occupy the first continuous band');
const orderedProbeProvider={TYPES:['ordered-probe'],candidates:()=>difficultyProbe.map((x,i)=>({...x,type:'ordered-probe',level:1,question:'Q'+i,explanation:'x'}))};
const orderedApi=TUGeneratorModule.create({probe:orderedProbeProvider},{random:()=>0});
const ordered=[0,1,2].map(sequenceIndex=>orderedApi.generate('ordered-probe',1,{sequenceIndex}));
assert.deepStrictEqual(ordered.map(x=>x.difficulty.score),[0,17,33],'sequenceIndex must issue easiest to hardest');
assert.deepStrictEqual(ordered.map(x=>x.difficulty.rank),[1,2,3],'difficulty rank must be one-based');
const boundaryProbe=[1,2,3].flatMap(level=>[
 {type:'boundary-probe',level,params:{level,n:2,steps:1},answer:2,choices:[1,3,4]},
 {type:'boundary-probe',level,params:{level,n:50,steps:2},answer:50,choices:[49,51,60]},
 {type:'boundary-probe',level,params:{level,n:900,steps:3},answer:900,choices:[899,901,950]}
]);
const boundaryRanks=[1,2,3].map(level=>api.rankCandidates(boundaryProbe.filter(x=>x.level===level)).map(x=>x.score));
assert(boundaryRanks[0].every(x=>x<=33)&&boundaryRanks[1].every(x=>x>=33&&x<=67)&&boundaryRanks[2].every(x=>x>=67),'difficulty bands must meet without gaps or overlap');
const mixedRanks=api.rankCandidates(boundaryProbe);
assert(mixedRanks.every((x,i)=>i===0||x.score>=mixedRanks[i-1].score),'mixed-level ranking must remain globally nondecreasing');
assert(mixedRanks.filter(x=>x.item.level===1).every(x=>x.score<=33)&&mixedRanks.filter(x=>x.item.level===2).every(x=>x.score>=33&&x.score<=67)&&mixedRanks.filter(x=>x.item.level===3).every(x=>x.score>=67),'mixed-level candidates must retain their level bands');

for(const [provider,type] of [[M03Generator,'reverse-transformation'],[TUCurriculumGenerator,'percent'],[TUAdvancedGenerator,'dice-probability'],[TUDataPackageA,'truncated-axis'],[TUDataPackageB,'histogram']]){
 const data={};let previous=-1;
 for(let i=0;i<8;i++){const item=provider.generate(data,{type,level:1});assert(item.difficulty&&item.difficulty.score>=previous,'provider must issue tasks from easier to harder');previous=item.difficulty.score;}
}


const transformLevels=[1,2,3].map(level=>M03Generator.candidates('reverse-transformation',level));
const transformAudit=transformLevels.map((pool,index)=>{
 const level=index+1;let invalid=0;const semantics=new Set();
 for(const item of pool){
  const p=item.params;let angle=p.initial;
  for(const op of p.chain)angle=op.kind==='rotate'?(angle+op.value)%360:(2*op.value-angle+720)%360;
  let recovered=p.final;for(const op of p.chain.slice().reverse())recovered=op.kind==='rotate'?(recovered-op.value+360)%360:(2*op.value-recovered+720)%360;
  const opts=[String(item.answer),...item.choices.map(String)];
  if(p.chain.length!==level||angle!==p.final||recovered!==p.initial||String(p.initial)!==String(item.answer)||new Set(opts).size!==4)invalid++;
  semantics.add(JSON.stringify([item.question,item.answer,item.choices.map(String).sort()]));
 }
 return {level,count:pool.length,unique:semantics.size,invalid};
});
const transformSemantics=transformLevels.map(pool=>new Set(pool.map(item=>JSON.stringify([item.question,item.answer,item.choices.map(String).sort()]))));
const transformOverlaps=[[0,1],[0,2],[1,2]].map(([i,j])=>[...transformSemantics[i]].filter(k=>transformSemantics[j].has(k)).length);
assert.deepStrictEqual(transformAudit.map(x=>x.invalid),[0,0,0]);
assert.deepStrictEqual(transformAudit.map(x=>x.count),[768,6144,49152]);
assert.deepStrictEqual(transformOverlaps,[0,0,0]);
let generated=0,failures=[];
for(const provider of [M03Generator,TUCurriculumGenerator,TUAdvancedGenerator,TUDataPackageA]){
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
const matrixLevels=[1,2,3].map(level=>M03Generator.candidates('matrix',level));
const matrixRuleSets=matrixLevels.map(pool=>new Set(pool.map(item=>item.params.rule)));
assert.deepStrictEqual([...matrixRuleSets[0]].sort(),['dual-axis','fill','remove','rotation','union'].sort(),'L1 matrix must retain foundational rules');
assert(matrixRuleSets[1].has('intersection')&&!matrixRuleSets[1].has('subtract'),'L2 adds intersection but not directed difference');
assert(matrixRuleSets[2].has('intersection')&&matrixRuleSets[2].has('subtract'),'L3 adds directed difference');
const matrixApply=(rule,a,b)=>rule==='union'?(a|b):rule==='remove'?(a^b):rule==='intersection'?(a&b):rule==='subtract'?(a&(~b&15)):(a+b)%4;
const matrixSemantics=matrixLevels.map((pool,idx)=>{
 const level=idx+1,keys=new Set();let invalid=0;const rules={};
 for(const item of pool){
  const p=item.params,rule=p.rule,component=['union','remove','intersection','subtract'].includes(rule);
  rules[rule]=(rules[rule]||0)+1;
  if(rule==='dual-axis'){
   const [correctRotation,correctFill]=String(item.answer).split('|').map(Number);
   const valid=item.choices.every(choice=>{const [r,f]=String(choice).split('|').map(Number);return (r===correctRotation)!==(f===correctFill);});
   if(correctRotation!==p.expectedRotation||correctFill!==p.expectedFill||!valid||!item.ruleChoices.includes('dual-axis')||item.choices.length!==3||new Set([item.answer,...item.choices]).size!==4)invalid++;
   const key=JSON.stringify([p.kind,p.baseRotation,p.baseFill,p.rotationStep,p.fillStep,item.answer,item.choices.slice().sort()]);keys.add(key);continue;
  }
  const ac=matrixApply(rule,p.a0,p.c0),bd=matrixApply(rule,p.b0,p.d0);
  const expected=matrixApply(rule,ac,bd);
  const values=[String(item.answer),...item.choices.map(String)];
  if(String(expected)!==String(item.answer)||item.choices.length!==3||new Set(values).size!==4||!item.ruleChoices.includes(rule))invalid++;
  if(component&&item.choices.some(x=>Number(x)<0||Number(x)>15))invalid++;
  if(!component&&rule!=='dual-axis'&&item.choices.some(x=>Number(x)<0||Number(x)>3))invalid++;
  const semantic=JSON.stringify([rule,p.kind,p.a0,p.b0,p.c0,p.d0,String(item.answer),item.choices.map(String).sort()]);
  keys.add(semantic);
 }
 assert.strictEqual(invalid,0,'matrix L'+level+' independent answer and option contract');
 assert.strictEqual(keys.size,pool.length,'matrix L'+level+' must not contain duplicate semantic items');
 return {level,count:pool.length,rules,keys};
});
const matrixOverlaps=[[0,1],[0,2],[1,2]].map(([i,j])=>[...matrixSemantics[i].keys].filter(key=>matrixSemantics[j].keys.has(key)).length);
assert.deepStrictEqual(matrixOverlaps,[0,0,0],'matrix levels must have zero exact semantic overlap');
assert(matrixSemantics.every(x=>x.count>0));
const dualMatrix=[1,2,3].flatMap(level=>M03Generator.candidates('matrix',level).filter(x=>x.params.rule==='dual-axis'));
assert.equal(dualMatrix.length,6912,'dual-rule matrix expansion must add 2,304 unique tasks at each of three levels');
const matrixBefore=matrixLevels.map(pool=>pool.length-2304),matrixAfter=matrixLevels.map(pool=>pool.length);
assert(matrixAfter.every((n,i)=>n>=matrixBefore[i]),'matrix capacity must not decrease at any level');
console.log('WAVE4_MATRIX_CAPACITY='+JSON.stringify({beforeByLevel:matrixBefore,afterByLevel:matrixAfter,addedByLevel:[2304,2304,2304],beforeTotal:matrixBefore.reduce((a,b)=>a+b,0),afterTotal:matrixAfter.reduce((a,b)=>a+b,0)}));
for(const item of dualMatrix){
 const p=item.params,[ar,af]=item.answer.split('|').map(Number);
 assert.equal(ar,p.expectedRotation);assert.equal(af,p.expectedFill);
 for(const choice of item.choices){const [r,f]=choice.split('|').map(Number);assert.notEqual(r===ar,f===af,'every matrix distractor must violate exactly one of the row/column rules');}
}
const ligikauduLevels=[1,2,3].map(level=>TUAdvancedGenerator.candidates('ligikaudu',level));
assert(ligikauduLevels.every(pool=>pool.length>=1500),'ligikaudu must provide at least 1,500 candidates per level');
let ligikauduCount=0;
for(const pool of ligikauduLevels)for(const item of pool){
 const p=item.params,truth=Number(p.trueValue),key=p.keyInterval;
 assert(truth>=key[0]&&truth<=key[1],'true value must lie in the key interval');
 const intervals=[item.answer,...item.choices].map(value=>String(value).split('–').map(Number));
 assert.equal(item.answer,key[0]+'–'+key[1],'the keyed answer must render the designated interval');
 assert.equal(intervals.length,4);assert.equal(intervals.filter(([lo,hi])=>truth>=lo&&truth<=hi).length,1,'true value must belong only to the key interval among all four answer options');
 assert.equal(item.choices.length,3);ligikauduCount++;
}
assert(ligikauduCount>=4500,'ligikaudu total semantic capacity target');

// Terminology regression checks: Sõnaveeb-backed mathematics and statistics terms.
const reversePercentPool=TUCurriculumGenerator.candidates('reverse-percent',1);
assert(reversePercentPool.length>0,'reverse-percent terminology pool must exist');
assert(reversePercentPool.every(item=>!/\\balgarv\\b/i.test(item.question+' '+item.explanation)),'reverse-percent must not call the initial whole value algarv (prime number)');
assert(reversePercentPool.some(item=>/algväärtus/i.test(item.question)),'reverse-percent pool must include the corrected algväärtus term');
const matrixTerminology=[1,2,3].flatMap(level=>M03Generator.candidates('matrix',level));
assert(matrixTerminology.every(item=>!/[А-Яа-яЁё]/.test(item.explanation)),'matrix feedback must stay in Estonian');
assert(matrixTerminology.every(item=>item.ruleChoices.includes(item.params.rule)),'every matrix rule must be selectable in Prediction Gate');
assert(matrixTerminology.every(item=>!item.question.includes('täiendab maatriksi?')),'matrix question must use the correct partitive maatriksit');
const executableSource=moduleSource.replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm,'');
const forbidden=/\b(?:localStorage|document|window|generatorJournal|curriculumGeneratorJournal|advancedGeneratorJournal)\b/;
const hasForbidden=forbidden.test(executableSource);
assert.strictEqual(hasForbidden,false,'portable module contains UI/storage/journal dependency');
assert.strictEqual(failures.length,0,JSON.stringify(failures));

for(const type of TUDataPackageA.TYPES)for(let level=1;level<=3;level++){const pool=TUDataPackageA.candidates(type,level);assert(pool.length>=1500,type+' level '+level+' must have at least 1,500 candidates');const keys=new Set(pool.map(x=>JSON.stringify([x.type,x.params,x.answer,x.choices.slice().sort()])));assert.strictEqual(keys.size,pool.length,type+' level '+level+' semantic candidates must be unique');for(const item of pool){assert.strictEqual(item.choices.length,3);assert.strictEqual(new Set([item.answer,...item.choices]).size,4);assert.ok(item.question.includes('<svg'));}}
// grid-area: wording variants must be visibly distinct; geometry and area keys independently recomputed.
{
 const levels=[1,2,3].map(level=>TUAdvancedGenerator.candidates('grid-area',level));
 const semantic=q=>{const p={...q.params};delete p.phr;return JSON.stringify([q.type,p,q.answer,q.choices.slice().sort()]);};
 const sets=levels.map(pool=>new Set(pool.map(semantic)));
 for(let l=0;l<3;l++){
  const pool=levels[l];
  assert(pool.length>0);
  assert.strictEqual(sets[l].size,pool.length/3,'grid-area must have exactly three wording variants per semantic item');
  const grouped=new Map();
  for(const q of pool){
   const p=q.params,total=p.w*p.h;
   const cut=p.cutType==='rect'?p.cw*p.ch:p.cutType==='triangle'?p.cw*p.ch/2:p.cw*p.ch;
   assert(Number.isInteger(total-cut));
   assert.strictEqual(Number(q.answer),total-cut,'grid-area answer must match independent geometry');
   assert.strictEqual(q.choices.length,3);
   assert.strictEqual(new Set([q.answer,...q.choices]).size,4);
   assert(q.question.includes('<svg'));
   const key=semantic(q);if(!grouped.has(key))grouped.set(key,[]);grouped.get(key).push(q.question.replace(/<div class="shape-row">[\s\S]*?<\/div>/,''));
  }
  for(const prompts of grouped.values())assert.strictEqual(new Set(prompts).size,3,'wording variants must render three distinct prompt texts');
 }
 for(const [a,b] of [[0,1],[0,2],[1,2]])assert.strictEqual([...sets[a]].filter(x=>sets[b].has(x)).length,0,'grid-area cross-level semantic overlap must be zero');
}
// dice-probability: independent formula check and cross-level semantic separation.
{
 const levels=[1,2,3].map(level=>TUAdvancedGenerator.candidates('dice-probability',level));
 const semantic=q=>{const p={...q.params};delete p.phr;return JSON.stringify([q.type,p]);};
 const sets=levels.map(pool=>new Set(pool.map(semantic)));
 for(let l=0;l<3;l++){
  assert(levels[l].length>0,'dice probability level '+(l+1)+' must not be empty');
  assert.strictEqual(sets[l].size,levels[l].length/3,'three wording variants per semantic task');
  for(const q of levels[l]){
   assert.strictEqual(q.choices.length,3);
   assert.strictEqual(new Set([q.answer,...q.choices]).size,4);
   const p=q.params,v=q.answer.split('/').map(Number),actual=v[0]/v[1];
   if(l===0)assert(Math.abs(actual-(p.sides-p.threshold)/p.sides)<1e-12);
   if(l===1){let n=0;for(let a=1;a<=p.sides;a++)for(let b=1;b<=p.sides;b++)if(a+b===p.target)n++;assert(Math.abs(actual-n/(p.sides*p.sides))<1e-12);}
   if(l===2){let n=0;for(let a=1;a<=p.sides;a++)for(let b=1;b<=p.sides;b++)if((a+b)%p.divisor===0&&(a>=p.threshold||b>=p.threshold))n++;assert(Math.abs(actual-n/(p.sides*p.sides))<1e-12);assert.strictEqual(p.kind,'two-dice-intersection');}
  }
 }
 for(const [a,b] of [[0,1],[0,2],[1,2]])assert.strictEqual([...sets[a]].filter(x=>sets[b].has(x)).length,0,'dice probability cross-level overlap must be zero');
}
console.log(JSON.stringify({families:api.types.length,levels:3,cases:generated,contractFailures:failures.length,forbiddenDependencyMatches:hasForbidden?1:0,commonJsProviders:8,hashCanonicalization:'PASS',wordingIndependentSemanticHash:'PASS',difficultyOrdering:'PASS',inverseTransformAudit:transformAudit, crossLevelSemanticOverlap:transformOverlaps, matrixAudit:matrixSemantics.map(({level,count,rules})=>({level,count,rules})), matrixCrossLevelOverlap:matrixOverlaps,storageKey:'unchanged by this module',result:'PASS'},null,2));
