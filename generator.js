/* TÜ Academic Test — M03 procedural generator v0.3.3
 * No prewritten question bank. Tasks are built at issue time from enumerated parameters.
 * Persistent data: parameter hashes, error queue and learner attempts only.
 */
(() => {
'use strict';
const TYPES=['sequence','rotation','reflection','counting','odd-one-out'];
const LEVELS=[1,2,3], LETTERS=['A','B','C','D'];
const rand=n=>Math.floor(Math.random()*n);
const pick=a=>a[rand(a.length)];
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=rand(i+1);[b[i],b[j]]=[b[j],b[i]];}return b;};
const SHAPES=['tri','square','diamond','pent','hex','hept','oct','arrow','l','asym'];
const ASK={
 sequence:['Milline kujund jätkab jada?','Vali järgmine kujund.','Milline kujund peab tulema küsimärgi asemele?','Leia mustri järgmine element.'],
 rotation:['Milline kujutis tekib pööramisel?','Vali kujundi õige pööratud asend.','Milline variant vastab antud pöördenurgale?','Kuidas näeb kujund välja pärast pööramist?'],
 reflection:['Milline kujutis on antud kujundi peegelpilt?','Vali õige peegeldus.','Milline variant tekib peegeldamisel?','Leia kujundi peegelpilt näidatud telje suhtes.'],
 counting:['Mitu külge on kujundil?','Mitu nurka on kujundil?','Mitu lõikepunkti on joonisel?','Mitu eraldi kujundit on kaardil?','Mitu sisemist sirglõiku on kujutatud?'],
 'odd-one-out':['Milline kujund erineb teistest?','Leia rühmast sobimatu kujund.','Milline kujund ei kuulu samasse rühma?','Vali kujund, mis rikub ülejäänud rühma reeglit.']
};
const svg=(kind,rotation=0,mirror=false,flip=false)=>{
 const shapes={
 tri:'<polygon points="50,9 92,88 8,88"/>',
 square:'<rect x="15" y="15" width="70" height="70"/>',
 diamond:'<polygon points="50,7 91,50 50,93 9,50"/>',
 pent:'<polygon points="50,7 95,39 78,92 22,92 5,39"/>',
 hex:'<polygon points="27,8 73,8 96,50 73,92 27,92 4,50"/>',
 hept:'<polygon points="50,5 88,24 96,66 68,94 29,91 5,58 18,19"/>',
 oct:'<polygon points="30,5 70,5 95,30 95,70 70,95 30,95 5,70 5,30"/>',
 arrow:'<path d="M50 5 L91 46 L66 46 L66 94 L34 94 L34 46 L9 46 Z"/>',
 l:'<path d="M20 12 V82 H88"/>',
 asym:'<path d="M12 18 L76 11 L59 43 L91 78 L31 91 Z"/>'
 };
 const body=shapes[kind]||shapes.tri;
 return '<svg viewBox="0 0 100 100" role="img" aria-label="geomeetriline kujund"><g transform="'+(mirror?'translate(100 0) scale(-1 1) ':'')+(flip?'translate(0 100) scale(1 -1) ':'')+'rotate('+rotation+' 50 50)" fill="#eaf3ff" stroke="#1264d8" stroke-width="4" stroke-linejoin="round">'+body+'</g></svg>';
};
const card=(kind,rot=0,mir=false,flip=false)=>'<span class="shape-card">'+svg(kind,rot,mir,flip)+'</span>';
const polygonSides={tri:3,square:4,diamond:4,pent:5,hex:6,hept:7,oct:8};
const canonical=o=>JSON.stringify(o);
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0).toString(16).padStart(8,'0');};
const distractors=(answer,values,kind)=>{
 const out=[];
 for(const v of values){if(String(v)!==String(answer)&&!out.some(x=>String(x)===String(v)))out.push(v);}
 if(out.length<3)throw new Error('INSUFFICIENT_DISTRACTORS:'+kind);
 return out.slice(0,3);
};
function candidates(type,level){
 const out=[];
 const asks=ASK[type];
 if(type==='sequence'){
  const sets=level===1?[
   ['tri','square'],['diamond','pent'],['hex','tri'],['square','pent'],['hept','diamond'],['oct','hex']
  ]:level===2?[
   ['tri','square','pent'],['diamond','hex','tri'],['square','hept','diamond'],['pent','oct','hex'],['hept','tri','oct'],['diamond','pent','square']
  ]:[
   ['tri','square','pent','hex'],['diamond','hept','tri','oct'],['square','pent','hept','diamond'],['hex','oct','tri','square'],['pent','diamond','oct','hept'],['tri','hex','diamond','square']
  ];
  for(let si=0;si<sets.length;si++)for(let phase=0;phase<sets[si].length;phase++)for(let ask=0;ask<asks.length;ask++)for(let form=0;form<3;form++){
   const p=sets[si],seq=Array.from({length:4},(_,i)=>p[(i+phase)%p.length]),answer=p[(4+phase)%p.length];
   out.push({type,level,params:{type,level,pattern:p,phase,ask,form},question:asks[ask]+'<div class="shape-row">'+seq.map(x=>card(x)).join('')+'<span class="shape-card question-mark">?</span></div>',answer,choices:distractors(answer,SHAPES,'sequence'),explanation:'Jadas kordub sama kujundite järjestus. Võrdle järjestikuseid elemente ja jätka korduvat mustrit.'});
  }
 } else if(type==='rotation'){
  const angles=level===1?[90,180]:level===2?[90,180,270]:[45,90,135,180,225,270,315];
  const shapes=level===1?['arrow','l','tri','diamond']:level===2?['arrow','l','asym','diamond','pent','tri']:SHAPES;
  for(const kind of shapes)for(const start of [0,90,180,270])for(const angle of angles)for(let ask=0;ask<asks.length;ask++){
   const expected=(start+angle)%360;
   out.push({type,level,params:{type,level,kind,start,angle,ask},question:asks[ask]+'<div class="shape-row">'+card(kind,start)+'<span class="arrow-sep">→</span><span class="shape-card question-mark">?</span></div><p class="muted">Pööra kujundit '+angle+'° päripäeva.</p>',answer:String(expected),choices:distractors(expected,[0,45,90,135,180,225,270,315],'rotation').map(Number),explanation:'Päripäevane pööramine liidab algasendile '+angle+'°. Kujundi kuju jääb samaks; muutub ainult selle orientatsioon.'});
  }
 } else if(type==='reflection'){
  const shapes=level===1?['l','arrow','tri','diamond']:level===2?['l','arrow','asym','diamond','pent','tri']:SHAPES;
  for(const kind of shapes)for(const axis of ['vertical','horizontal'])for(const orientation of [0,90,180,270])for(let ask=0;ask<asks.length;ask++)for(let presentation=0;presentation<2;presentation++){
   const correct=axis==='vertical'?'vertical-mirror':'horizontal-mirror';
   out.push({type,level,params:{type,level,kind,axis,orientation,ask,presentation},question:asks[ask]+' Telg: '+(axis==='vertical'?'vertikaalne':'horisontaalne')+'.<div class="shape-row">'+card(kind,orientation)+'<span class="arrow-sep">│</span><span class="shape-card question-mark">?</span></div>',answer:correct,choices:['same','vertical-mirror','horizontal-mirror','rotation-180'].filter(x=>x!==correct),explanation:'Peegeldamisel paiknevad punktid telje suhtes võrdsel kaugusel teisel pool telge. Peegeldus ei ole pööramine.'});
  }
 } else if(type==='counting'){
  // Parameterized polygon cards, compound cards and line-intersection diagrams.
  const shapeKinds=['tri','square','diamond','pent','hex','hept','oct'];
  if(level===1){
   for(const kind of shapeKinds)for(let ask=0;ask<2;ask++)for(let variant=0;variant<4;variant++){
    const n=polygonSides[kind];
    out.push({type,level,params:{type,level,kind,ask,variant},question:asks[ask]+'<div class="shape-row">'+card(kind)+'</div>',answer:n,choices:distractors(n,[n-2,n-1,n+1,n+2,n+3],'counting').map(Number),explanation:'Hulknurga külgede ja tippude arv on võrdne. Loenda iga külg või tipp üks kord.'});
   }
  } else if(level===2){
   for(let a=0;a<shapeKinds.length;a++)for(let b=0;b<shapeKinds.length;b++)for(let relation=0;relation<3;relation++)for(let ask=0;ask<2;ask++){
    const count=relation===0?2:relation===1?3:4;
    const kinds=Array.from({length:count},(_,i)=>shapeKinds[(a+i*b+relation)%shapeKinds.length]);
    const n=relation===0?count:relation===1?kinds.reduce((s,k)=>s+polygonSides[k],0):kinds.reduce((s,k)=>s+polygonSides[k],0)-2;
    const visual=kinds.map(k=>card(k)).join('');
    out.push({type,level,params:{type,level,a,b,relation,ask},question:(ask===0?'Mitu eraldi kujundit on kaardil?':'Mitu külge on kõigil kujunditel kokku?')+'<div class="shape-row">'+visual+'</div>',answer:ask===0?count:n,choices:distractors(ask===0?count:n,[ask===0?count-1:n-1,ask===0?count+1:n+1,ask===0?count+2:n+2,ask===0?count+3:n+3],'counting').map(Number),explanation:ask===0?'Loenda eraldi suletud kujundid.':'Liida iga kujundi küljed kokku; ühtegi külge ei jäeta vahele.'});
   }
  } else {
   for(let intersections=1;intersections<=6;intersections++)for(let inner=0;inner<=5;inner++)for(let closed=1;closed<=4;closed++)for(let ask=0;ask<3;ask++){
    const answer=ask===0?intersections:ask===1?inner:closed;
    const lines='<svg viewBox="0 0 180 110" role="img" aria-label="joonte skeem"><g stroke="#1264d8" stroke-width="3" fill="none"><path d="M15 15 L165 95 M15 95 L165 15"/>'+Array.from({length:inner},(_,i)=>'<path d="M'+(20+i*25)+' 20 L'+(30+i*22)+' 88"/>').join('')+'</g><g fill="#eaf3ff" stroke="#1264d8">'+Array.from({length:closed},(_,i)=>'<circle cx="'+(22+i*40)+'" cy="55" r="7"/>').join('')+'</g></svg>';
    out.push({type,level,params:{type,level,intersections,inner,closed,ask},question:(ask===0?'Mitu lõikepunkti on joonisel?':ask===1?'Mitu sisemist sirglõiku on kujutatud?':'Mitu suletud märgitud elementi on joonisel?')+'<div class="shape-row">'+lines+'</div>',answer,choices:distractors(answer,[answer-2,answer-1,answer+1,answer+2,answer+3],'counting').map(Number),explanation:ask===0?'Loenda ainult joonte tegelikud ristumiskohad.':ask===1?'Loenda sisemised sirglõigud, mitte välispiiri.':'Loenda iga suletud märgitud elementi üks kord.'});
   }
  }
 } else if(type==='odd-one-out'){
  const criteria=['sides','symmetry','right-angles','closed'];
  const sets={
   sides:[['tri','square','pent','hex'],['square','pent','hex','oct'],['diamond','tri','hept','square'],['pent','oct','tri','hept']],
   symmetry:[['square','diamond','asym','l'],['hex','tri','asym','arrow'],['pent','square','l','hept'],['oct','diamond','arrow','asym']],
   'right-angles':[['square','tri','pent','hex'],['square','diamond','tri','hept'],['square','pent','oct','arrow'],['square','hex','diamond','asym']],
   closed:[['tri','square','pent','l'],['diamond','hex','arrow','asym'],['pent','oct','l','hept'],['tri','diamond','asym','square']]
  };
  const property={
   sides:{tri:3,square:4,diamond:4,pent:5,hex:6,hept:7,oct:8,arrow:7,asym:5,l:2},
   symmetry:{tri:true,square:true,diamond:true,pent:false,hex:true,hept:false,oct:true,arrow:false,asym:false,l:false},
   'right-angles':{tri:false,square:true,diamond:false,pent:false,hex:false,hept:false,oct:false,arrow:false,asym:false,l:true},
   closed:{tri:true,square:true,diamond:true,pent:true,hex:true,hept:true,oct:true,arrow:true,asym:true,l:false}
  };
  for(let ci=0;ci<criteria.length;ci++)for(let si=0;si<sets[criteria[ci]].length;si++)for(let oddIndex=0;oddIndex<4;oddIndex++)for(let ask=0;ask<asks.length;ask++)for(let rotation=0;rotation<4;rotation++){
   const criterion=criteria[ci],base=sets[criterion][si],odd=base[oddIndex],arr=[...base];
   // Build a set with exactly one outlier for the selected property.
   const target=property[criterion][base[0]];
   for(let j=0;j<4;j++)if(j!==oddIndex){
    const candidatesFor=SHAPES.filter(k=>k!==odd&&String(property[criterion][k])===String(target));
    if(candidatesFor.length)arr[j]=candidatesFor[(j+si)%candidatesFor.length];
   }
   const vals=arr.map(k=>property[criterion][k]);
   if(vals.filter(v=>String(v)!==String(vals[oddIndex])).length!==3)continue;
   const ordered=arr.map((kind,i)=>({kind,i}));const correct=oddIndex;
   const labels=['I','II','III','IV'];
   out.push({type,level,params:{type,level,criterion,si,oddIndex,ask,rotation,arr},question:asks[ask]+'<div class="shape-row">'+ordered.map((x,i)=>'<div>'+card(x.kind,rotation*90)+'<small>'+labels[i]+'</small></div>').join('')+'</div><p class="muted">Milline väide eristab üht kujundit?</p>',answer:String(correct),choices:['0','1','2','3'].filter(x=>x!==String(correct)),explanation:criterion==='sides'?'Ühel kujundil on teistest erinev külgede arv.':criterion==='symmetry'?'Ühel kujundil puudub ülejäänud kujunditele omane sümmeetria.':criterion==='right-angles'?'Ühel kujundil on täisnurk, mida teistel ei ole, või vastupidi.':'Üks kujund ei ole suletud; teised on suletud kujundid.'});
  }
 }
 return out;
}
function makeItem(raw){
 let choices=raw.choices.map(String);
 const answer=String(raw.answer);
 choices=distractors(answer,choices,raw.type);
 const all=shuffle([answer,...choices]);
 return {type:raw.type,level:raw.level,skill:raw.type,params:raw.params,question:raw.question,answer,options:all.map(v=>({value:v,label:raw.type==='odd-one-out'?['I','II','III','IV'][Number(v)]:v,svg:optionSvg(raw,v)})),explanation:raw.explanation,visual:raw.type};
}
function optionSvg(raw,value){
 if(raw.type==='rotation')return svg(raw.params.kind,Number(value));
 if(raw.type==='reflection'){
  if(value==='same')return svg(raw.params.kind,raw.params.orientation);
  if(value==='vertical-mirror')return svg(raw.params.kind,raw.params.orientation,true,false);
  if(value==='horizontal-mirror')return svg(raw.params.kind,raw.params.orientation,false,true);
  return svg(raw.params.kind,(raw.params.orientation+180)%360);
 }
 if(raw.type==='sequence'||raw.type==='odd-one-out')return svg(value);
 return '';
}
function make(type,level){const all=candidates(type,level);if(!all.length)throw new Error('EMPTY_PARAMETER_SPACE');return makeItem(pick(all));}
function generate(data,{type=null,level=1,mixed=false}={}){
 const journal=data.generatorJournal||(data.generatorJournal=[]);
 const used=new Set(journal.map(x=>x.hash));
 const pool=[];
 const types=mixed?TYPES:[type||'sequence'];
 for(const t of types)for(const lv of (level===0?LEVELS:[level]))pool.push(...candidates(t,lv));
 const available=shuffle(pool.filter(x=>!used.has(hash(canonical(x.params)))));
 if(!available.length)throw new Error('PARAMETER_SPACE_EXHAUSTED');
 const raw=available[0],item=makeItem(raw),h=hash(canonical(raw.params));
 const state=data.generatorPositionState||(data.generatorPositionState={bag:[],counts:[0,0,0,0]});
 if(!Array.isArray(state.bag))state.bag=[];
 if(!state.bag.length)state.bag=shuffle([0,1,2,3]);
 const pos=state.bag.pop();
 const correct=item.options.find(o=>o.value===item.answer);
 const others=shuffle(item.options.filter(o=>o.value!==item.answer));
 const options=[...others];options.splice(pos,0,correct);state.counts[pos]=(state.counts[pos]||0)+1;
 const id='m03-'+h+'-'+(journal.length+1),issuedAt=new Date().toISOString();
 journal.push({hash:h,type:raw.type,level:raw.level,id,issuedAt});
 return {...item,id,hash:h,correctPosition:pos,options,issuedAt};
}
function capacity(type,level){const list=candidates(type,level);return {type,level,raw:list.length,unique:new Set(list.map(x=>hash(canonical(x.params)))).size};}
window.M03Generator={TYPES,LEVELS,generate,make,hash,svg,capacity,candidates};
})();