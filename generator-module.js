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
  const generate=(type,level)=>{
   if(typeof type!=='string'||!registry.has(type))throw new Error('UNKNOWN_GENERATOR_TYPE:'+type);
   if(!Number.isInteger(level)||level<1||level>3)throw new RangeError('INVALID_LEVEL:'+level);
   const provider=registry.get(type),pool=provider.candidates(type,level);
   if(!Array.isArray(pool)||pool.length===0)throw new Error('EMPTY_PARAMETER_SPACE:'+type+':'+level);
   const raw=pool[Math.floor(random()*pool.length)];
   const rendered=typeof provider.makeItem==='function'?provider.makeItem(raw):null;
   const answer=String(raw.answer);
   const rawOptions=rendered&&Array.isArray(rendered.options)
    ?rendered.options.map(o=>({value:String(o.value),label:String(o.label??o.value),svg:String(o.svg||'')}))
    :shuffle([answer,...(raw.choices||[]).map(String).filter(v=>v!==answer).slice(0,3)],random).map(v=>({value:v,label:v,svg:''}));
   const unique=new Set(rawOptions.map(o=>o.value));
   if(rawOptions.length!==4||unique.size!==4||!unique.has(answer))throw new Error('INVALID_OPTION_CONTRACT:'+type);
   const optionsList=shuffle(rawOptions,random);
   const params=raw.params&&typeof raw.params==='object'?JSON.parse(JSON.stringify(raw.params)):{};
   const semanticParams={...params};\n  for(const key of ['phr','phrase','wording','formulation','askText'])delete semanticParams[key];\n  const semanticPayload={type,level,params:semanticParams,answer,choices:rawOptions.map(o=>o.value).sort()};
   const parameterHash=hash({type,level,params});
   const semanticHash=hash(semanticPayload);
   return {
    type,level,question:String(raw.question),options:optionsList,
    correctAnswer:answer,explanation:String(raw.explanation||''),parameters:params,
    hashes:{parameter:parameterHash,semantic:semanticHash},
    metadata:{skill:String(raw.skill||type),visual:String(raw.visual||type),provider:provider===providers.m03?'m03':provider===providers.math?'math':'advanced'}
   };
  };
  return Object.freeze({generate,types:Object.freeze([...registry.keys()].sort()),hash});
 };
 return Object.freeze({create,hash,canonical});
});
