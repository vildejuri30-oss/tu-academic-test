/* TÜ Academic Test — M03 parametric generator v0.3.0
 * Families: shape sequence, rotation, reflection, element counting, odd-one-out.
 * Each task is assembled from a finite, explicit parameter space at issue time.
 * Distractors encode common misconceptions; no random-number-only distractors.
 */
(() => {
'use strict';
const TYPES=['sequence','rotation','reflection','counting','odd-one-out'];
const LEVELS=[1,2,3];
const rand=n=>Math.floor(Math.random()*n);
const pick=a=>a[rand(a.length)];
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=rand(i+1);[b[i],b[j]]=[b[j],b[i]];}return b;};
const svg=(kind,rotation=0,mirror=false,flip=false)=>{
 const shapes={tri:'<polygon points="50,10 90,84 10,84"/>',square:'<rect x="16" y="16" width="68" height="68"/>',pent:'<polygon points="50,8 91,38 76,86 24,86 9,38"/>',hex:'<polygon points="28,10 72,10 94,50 72,90 28,90 6,50"/>',arrow:'<path d="M50 8 L82 42 L62 42 L62 90 L38 90 L38 42 L18 42 Z"/>',l:'<path d="M20 15 V80 H82"/>',asym:'<path d="M15 20 L78 20 L60 48 L85 80 L30 72 Z"/>'};
 const body=shapes[kind]||(typeof kind==='string'&&kind.startsWith('poly')?(()=>{const n=Number(kind.slice(4));const pts=Array.from({length:n},(_,i)=>`${50+40*Math.cos(-Math.PI/2+i*2*Math.PI/n)},${50+40*Math.sin(-Math.PI/2+i*2*Math.PI/n)}`).join(' ');return `<polygon points="${pts}"/>`;})():shapes.tri);return `<svg viewBox="0 0 100 100" role="img" aria-label="geomeetriline kujund"><g transform="${mirror?'translate(100 0) scale(-1 1) ':''}${flip?'translate(0 100) scale(1 -1) ':''}rotate(${rotation} 50 50)" fill="#eaf3ff" stroke="#1264d8" stroke-width="4" stroke-linejoin="round">${body}</g></svg>`;
};
const svgCard=(k,r=0,m=false)=>`<span class="shape-card">${svg(k,r,m)}</span>`;
const make=(type,level)=>{
 let q,answer,wrong=[],explain,visual='',skill=type,params={type,level};
 if(type==='sequence'){
  const shapes=['tri','square','pent','hex','diamond'];
  const cycleLen=level===1?2:level===2?3:4;const pattern=shuffle(shapes).slice(0,cycleLen);const seq=Array.from({length:4},(_,i)=>pattern[i%cycleLen]);const next=pattern[4%cycleLen];
  const ask=pick(['Milline kujund jätkab jada?','Vali järgmine kujund.','Milline kujund peab tulema küsimärgi asemele?']);
  q=`${ask}<div class="shape-row">${seq.map(x=>svgCard(x)).join('')}<span class="shape-card question-mark">?</span></div>`;answer=next;
  wrong=shapes.filter(x=>x!==next).slice(0,3);
  explain=`Jadas kordub ${cycleLen}-kujuline järjestus. Pärast viimast kujundit algab sama muster uuesti.`;
  params={...params,pattern,cycleLen,seq,next,ask,shapeSet:shapes};visual='figures';
 } else if(type==='rotation'){
  const angles=level===1?[90,180]:level===2?[90,180,270]:[45,90,135,180,270];const angle=pick(angles),start=pick([0,90,180,270]);const kind=level===3?'asym':'arrow';const expected=(start+angle)%360;
  const ask=pick([`Kujundit pööratakse ${angle}° päripäeva. Milline on tulemus?`,`Milline kujutis tekib ${angle}° päripäevasel pööramisel?`,`Vali kujundi õige pööratud asend (${angle}° päripäeva).`]);
  q=`${ask}<div class="shape-row">${svgCard(kind,start)}<span class="arrow-sep">→</span><span class="shape-card question-mark">?</span></div>`;answer=expected;
  wrong=[0,90,180,270].filter(x=>x!==expected).slice(0,3);explain=`Päripäevane pööramine liidab algasendile ${angle}°. Peegeldamine muudaks kuju suunda, mitte ei pööraks seda ümber keskpunkti.`;
  params={...params,kind,start,angle,expected,ask};visual='rotation';
 } else if(type==='reflection'){
  const axis=pick(['vertical','horizontal']);const kind=level===1?'l':level===2?'asym':'arrow';const correct=axis==='vertical'?'vertical-mirror':'horizontal-mirror';
  const ask=pick(['Milline kujutis on antud kujundi peegelpilt?','Vali õige peegeldus.','Milline variant tekib peegeldamisel?']);
  q=`${ask} Telg: ${axis==='vertical'?'vertikaalne':'horisontaalne'}.<div class="shape-row">${svgCard(kind)}<span class="arrow-sep">│</span><span class="shape-card question-mark">?</span></div>`;answer=correct;
  wrong=['rotation-90','rotation-270','same'];explain=`Peegeldamisel paiknevad punktid peegelteljega võrdsel kaugusel teisel pool telge. Pööramine ei ole peegeldamine.`;
  params={...params,axis,kind,correct,ask};visual='reflection';
 } else if(type==='counting'){
  const sides=level===1?3+rand(3):level===2?5+rand(2):6+rand(3);const ask=pick(['Mitu külge on kujundil?','Loenda kujundi nurgad.','Mitu sirglõiku moodustab kujundi piirjoone?']);const isAngle=ask.includes('nurgad');
  q=`${ask}<div class="shape-row">${svgCard(sides===3?'tri':sides===4?'square':sides===5?'pent':`poly${sides}`)}</div>`;answer=sides;
  wrong=[sides-1,sides+1,sides+2];explain=`Selle hulknurga külgede ja nurkade arv on võrdne. Loenda iga eraldi külg või tipp täpselt üks kord.`;
  params={...params,sides,ask,isAngle};visual='count';
 } else {
  const sets=['tri','pent','hex','square'];const odd='square';const others=sets.filter(x=>x!==odd);const reason=level===1?'ainus nelinurk':level===2?'ainus nelja küljega kujund':'ainus kujund, millel on neli täisnurka';
  const ask=pick(['Milline kujund on teistest erinev?','Leia rühmast sobimatu kujund.','Milline kujund ei kuulu samasse rühma?']);q=`${ask}<div class="shape-row">${shuffle(sets).map(x=>svgCard(x)).join('')}</div>`;answer=odd;wrong=others;explain=`Õige valik on ${odd==='tri'?'kolmnurk':odd==='square'?'ruut':odd==='pent'?'viisnurk':'kuusnurk'}, sest ${reason}.`;params={...params,odd,sets,reason,ask};visual='odd';
 }
 const options=[answer,...wrong].map((v,i)=>({value:String(v),label:v,svg:visual==='rotation'?svg('arrow',v):visual==='reflection'?v==='same'?svg('l'):v==='rotation-90'?svg('l',90):v==='rotation-270'?svg('l',270):v==='horizontal-mirror'?svg('l',0,false,true):svg('l',0,true,false):visual==='figures'?svg(v):visual==='count'?String(v):svg(v)}));
 // Unique semantic distractors; fail closed instead of silently padding with random answers.
 const unique=[...new Map(options.map(o=>[o.value,o])).values()];if(unique.length!==4)throw new Error('DUPLICATE_OPTIONS:'+type+':'+level);
 return {type,level,skill,params,question:q,answer:String(answer),options:shuffle(unique),explanation:explain,visual};
};
const stable=o=>JSON.stringify(o,Object.keys(o).sort());
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0).toString(16).padStart(8,'0');};
function generate(data,{type=null,level=1,mixed=false}={}){
 const journal=data.generatorJournal||(data.generatorJournal=[]);const used=new Set(journal.map(x=>x.hash));
 const errorTypes=Object.keys(data.generatorErrors||{}).filter(k=>(data.generatorErrors[k].pending||[]).length>0);
 for(let tries=0;tries<5000;tries++){
  const t=mixed?(errorTypes.length?pick(errorTypes):pick(TYPES)):(type||'sequence');const lv=level===0?pick(LEVELS):level;const item=make(t,lv);const canonical=JSON.stringify(item.params);const h=hash(canonical);if(used.has(h))continue;
  // Correct answer position: shuffle candidates; a rolling balanced queue avoids long-run letter bias.
  const posState=data.generatorPositionState||(data.generatorPositionState={bag:[],counts:[0,0,0,0]});if(!posState.bag.length)posState.bag=shuffle([0,1,2,3]);const correctPos=posState.bag.pop();const distractors=item.options.filter(o=>o.value!==item.answer);const arranged=[...distractors];arranged.splice(correctPos,0,{value:item.answer,label:item.answer,svg:item.options.find(o=>o.value===item.answer).svg});
  posState.counts[correctPos]++;const issued={...item,id:'m03-'+h+'-'+(journal.length+1),hash:h,options:arranged,correctPosition:correctPos,issuedAt:new Date().toISOString()};journal.push({hash:h,type:t,level:lv,issuedAt:issued.issuedAt,id:issued.id});return issued;
 }
 throw new Error('PARAMETER_SPACE_EXHAUSTED');
}
window.M03Generator={TYPES,LEVELS,generate,make,hash,svg};
})();
