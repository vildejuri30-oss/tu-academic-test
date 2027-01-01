/* TÜ Academic Test — portable generator module v1
 * Pure adapter layer: no DOM, localStorage, learner journal, UI or project state.
 * Providers are injected by the host; journal/deduplication is the host's responsibility.
 */
(function(root,factory){
 'use strict';
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;
 if(root)root.TUGeneratorModule=api;
})(typeof globalThis!=='undefined'?globalThis:null,function(){
 'use strict';
 const canonical=value=>{
  if(Array.isArray(value))return '['+value.map(canonical).join(',')+']';
  if(value&&typeof value==='object')return '{'+Object.keys(value).sort().map(k=>JSON.stringify(k)+':'+canonical(value[k])).join(',')+'}';
  return JSON.stringify(value);
 };
 const hash=value=>{
  const s=typeof value==='string'?value:canonical(value);
  let h=2166136261;
  for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}
  return (h>>>0).toString(16).padStart(8,'0');
 };
 const shuffle=(items,random)=>{
  const out=items.slice();
  for(let i=out.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}
  return out;
 };
 const difficultyFeatures=item=>{
  const p=item.params||{},nums=[];
  const excluded=/(?:level|ask|phr|phase|index|variant|seed|shapeIndex|orientationStep)/i;
  const walk=(v,k='')=>{if(typeof v==='number'&&Number.isFinite(v)&&!excluded.test(k))nums.push(Math.abs(v));else if(Array.isArray(v))v.forEach(x=>walk(x,k));else if(v&&typeof v==='object')Object.entries(v).forEach(([key,value])=>walk(value,key));};
  walk(p);
  const magnitude=nums.length?nums.reduce((s,n)=>s+Math.log1p(n),0)/nums.length:0;
  const answer=Number(item.answer),choices=(item.choices||[]).map(Number).filter(Number.isFinite);
  const gaps=choices.filter(v=>Number.isFinite(answer)&&v!==answer).map(v=>Math.abs(v-answer)/(1+Math.abs(answer)));
  const proximity=gaps.length?1/(1+Math.min(...gaps)):0.5;
  const steps=Math.max(1,Number(p.steps)||0,Array.isArray(p.chain)?p.chain.length:0,Array.isArray(p.pattern)?Math.max(1,p.pattern.length-1):0,Array.isArray(p.components)?p.components.length:0);
  return {magnitude,proximity,steps,raw:0.35*magnitude+0.35*proximity+0.30*steps};
 };
 const rankCache=new WeakMap();
 const rankCandidates=pool=>{
  if(rankCache.has(pool))return rankCache.get(pool);
  const rows=pool.map((item,index)=>({item,index,features:difficultyFeatures(item)}));
  const groups=new Map();
  rows.forEach(row=>{const level=Number(row.item.level||row.item.params?.level||1);if(!groups.has(level))groups.set(level,[]);groups.get(level).push(row);});
  for(const [level,group] of groups){
   let lo=Infinity,hi=-Infinity;for(const row of group){if(row.features.raw<lo)lo=row.features.raw;if(row.features.raw>hi)hi=row.features.raw;}
   group.forEach(x=>{x.localScore=hi===lo?50:Math.round((x.features.raw-lo)/(hi-lo)*100);x.score=Math.round(((Math.max(1,Math.min(3,level))-1)*100+x.localScore)/3);});
  }
  rows.sort((a,b)=>a.score-b.score||a.index-b.index);
  rankCache.set(pool,rows);return rows;
 };
 const create=(providers,options={})=>{
  const random=typeof options.random==='function'?options.random:Math.random;
  if(!providers||typeof providers!=='object')throw new TypeError('providers must be an object');
  const registry=new Map();
  for(const provider of Object.values(providers)){
   if(!provider||!Array.isArray(provider.TYPES)||typeof provider.candidates!=='function')continue;
   for(const type of provider.TYPES){
    if(registry.has(type))throw new Error('DUPLICATE_GENERATOR_TYPE:'+type);
    registry.set(type,provider);
   }
  }
  const generate=(type,level,sequence={})=>{
   if(typeof type!=='string'||!registry.has(type))throw new Error('UNKNOWN_GENERATOR_TYPE:'+type);
   if(!Number.isInteger(level)||level<1||level>3)throw new RangeError('INVALID_LEVEL:'+level);
   const provider=registry.get(type),pool=provider.candidates(type,level);
   if(!Array.isArray(pool)||pool.length===0)throw new Error('EMPTY_PARAMETER_SPACE:'+type+':'+level);
   const ranked=rankCandidates(pool);
   const sequenceIndex=Number.isInteger(sequence.sequenceIndex)?Math.max(0,Math.min(pool.length-1,sequence.sequenceIndex)):null;
   const raw=sequenceIndex===null?pool[Math.floor(random()*pool.length)]:ranked[sequenceIndex].item;
   const rendered=typeof provider.makeItem==='function'?provider.makeItem(raw):null;
   const answer=String(raw.answer);
   const rawOptions=rendered&&Array.isArray(rendered.options)
    ?rendered.options.map(o=>({value:String(o.value),label:String(o.label??o.value),svg:String(o.svg||'')}))
    :shuffle([answer,...(raw.choices||[]).map(String).filter(v=>v!==answer).slice(0,3)],random).map(v=>({value:v,label:v,svg:''}));
   const unique=new Set(rawOptions.map(o=>o.value));
   if(rawOptions.length!==4||unique.size!==4||!unique.has(answer))throw new Error('INVALID_OPTION_CONTRACT:'+type);
   const optionsList=shuffle(rawOptions,random);
   const params=raw.params&&typeof raw.params==='object'?JSON.parse(JSON.stringify(raw.params)):{};
   const semanticParams={...params};
  for(const key of ['phr','phrase','wording','formulation','askText'])delete semanticParams[key];
  const semanticPayload={type,level,params:semanticParams,answer,choices:rawOptions.map(o=>o.value).sort()};
   const parameterHash=hash({type,level,params});
   const semanticHash=hash(semanticPayload);
   return {
    type,level,question:String(raw.question),options:optionsList,
    correctAnswer:answer,explanation:String(raw.explanation||''),parameters:params,
    hashes:{parameter:parameterHash,semantic:semanticHash},
    difficulty:(()=>{const row=ranked.find(x=>x.item===raw);return {score:row?row.score:50,rank:row?ranked.indexOf(row)+1:1,total:pool.length,features:row?row.features:null};})(),
    metadata:{skill:String(raw.skill||type),visual:String(raw.visual||type),provider:provider===providers.data?'data':provider===providers.dataB?'dataB':provider===providers.dataC?'dataC':provider===providers.algebra?'algebra':provider===providers.algebraC?'algebraC':provider===providers.spatial?'spatial':provider===providers.m03?'m03':provider===providers.math?'math':'advanced'}
   };
  };
  return Object.freeze({generate,types:Object.freeze([...registry.keys()].sort()),hash,difficultyFeatures,rankCandidates});
 };
 return Object.freeze({create,hash,canonical});
});
