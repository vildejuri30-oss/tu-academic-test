/* TÜ Academic Test — M03 procedural generator v0.3.3
 * No prewritten question bank. Tasks are built at issue time from enumerated parameters.
 * Persistent data: parameter hashes, error queue and learner attempts only.
 */
(() => {
'use strict';
const TYPES=['sequence','rotation','reflection','reverse-transformation','counting','odd-one-out','composite-counting','cube-net','cube-net-validity','matrix','analogy','feature-sequence','paper-fold','symmetry','underdetermined'];
const LEVELS=[1,2,3], LETTERS=['A','B','C','D'];
const rand=n=>Math.floor(Math.random()*n);
const pick=a=>a[rand(a.length)];
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=rand(i+1);[b[i],b[j]]=[b[j],b[i]];}return b;};
const SHAPES=['tri','square','diamond','rect','para','pent','hex','hept','oct','arrow','l','asym'];
const ASK={
 sequence:['Milline kujund jätkab jada?','Vali järgmine kujund.','Milline kujund peab tulema küsimärgi asemele?','Leia mustri järgmine element.'],
 rotation:['Milline kujutis tekib pööramisel?','Vali kujundi õige pööratud asend.','Milline variant vastab antud pöördenurgale?','Kuidas näeb kujund välja pärast pööramist?'],
 reflection:['Milline kujutis on antud kujundi peegelpilt?','Vali õige peegeldus.','Milline variant tekib peegeldamisel?','Leia kujundi peegelpilt näidatud telje suhtes.'],
 counting:['Mitu külge on kujundil?','Mitu nurka on kujundil?','Mitu lõikepunkti on joonisel?','Mitu eraldi kujundit on kaardil?','Mitu sisemist sirglõiku on kujutatud?'],
 'odd-one-out':['Milline kujund erineb teistest?','Leia rühmast sobimatu kujund.','Milline kujund ei kuulu samasse rühma?','Vali kujund, mis rikub ülejäänud rühma reeglit.'],
 'feature-sequence':['Milline kujund jätkab tunnuste muutumise jada?','Vali järgmine kujund tunnuste jadas.','Milline variant sobib mustri jätkuks?']
};
const svg=(kind,rotation=0,mirror=false,flip=false,reflectAngle=null)=>{
 const shapes={
 tri:'<polygon points="50,7.7897645 94,84 6,84"/>',
 square:'<rect x="15" y="15" width="70" height="70"/>',
 rect:'<rect x="8" y="25" width="84" height="50"/>',
 para:'<polygon points="22,20 88,20 72,80 6,80"/>',
 kite:'<polygon points="50,8 91,50 50,92 25,50"/>',
 trapezoid:'<polygon points="25,15 75,15 94,85 6,85"/>',
 diamond:'<polygon points="50,7 91,50 50,93 9,50"/>',
 pent:'<polygon points="50,7 95,39 78,92 22,92 5,39"/>',
 hex:'<polygon points="27,8 73,8 96,50 73,92 27,92 4,50"/>',
 hept:'<polygon points="50,5 88,24 96,66 68,94 29,91 5,58 18,19"/>',
 oct:'<polygon points="32.79,8.35 67.21,8.35 91.65,32.79 91.65,67.21 67.21,91.65 32.79,91.65 8.35,67.21 8.35,32.79"/>',
 arrow:'<path d="M50 5 L91 46 L66 46 L66 94 L34 94 L34 46 L9 46 Z"/>',
 l:'<path d="M20 12 V82 H88"/>',
 asym:'<path d="M12 18 L76 11 L59 43 L91 78 L31 91 Z"/>',
 asym2:'<path d="M15 14 L80 9 L91 39 L62 53 L77 88 L24 79 L8 47 Z"/>',
 asym3:'<path d="M18 8 L42 23 L88 17 L71 57 L94 84 L35 91 L11 62 Z"/>',
 asym4:'<path d="M9 31 L48 8 L74 24 L91 67 L53 92 L25 71 L14 53 Z"/>',
 asym5:'<polygon points="14,12 83,7 69,31 94,58 58,91 39,67 7,82"/>',
 asym6:'<polygon points="8,24 39,9 57,27 91,16 78,54 94,83 48,72 25,94"/>',
 asym7:'<polygon points="21,6 55,18 88,9 72,43 96,69 54,87 30,65 5,79"/>',
 asym8:'<polygon points="9,16 63,8 49,36 91,47 74,91 43,72 18,94 26,51"/>',
 asym9:'<polygon points="17,8 45,25 86,13 68,49 94,85 51,76 24,94 31,53 6,34"/>',
 asym10:'<polygon points="7,33 38,8 62,22 91,12 79,48 95,77 57,88 29,69 12,91"/>',
 asym11:'<polygon points="18,9 72,16 54,39 93,61 63,92 41,67 8,81 29,45"/>'
 };
 const body=shapes[kind]||shapes.tri;
 const transform=reflectAngle!==null?'translate(50 50) rotate('+reflectAngle+') scale(1 -1) rotate('+(-reflectAngle)+') translate(-50 -50) rotate('+rotation+' 50 50)':(mirror?'translate(100 0) scale(-1 1) ':'')+(flip?'translate(0 100) scale(1 -1) ':'')+'rotate('+rotation+' 50 50)';
 return '<svg viewBox="0 0 100 100" role="img" aria-label="geomeetriline kujund"><g transform="'+transform+'" fill="#eaf3ff" stroke="#1264d8" stroke-width="4" stroke-linejoin="round">'+body+'</g></svg>';
};
const card=(kind,rot=0,mir=false,flip=false)=>'<span class="shape-card">'+svg(kind,rot,mir,flip)+'</span>';
const reflectionQuestionSvg=(kind,rotation,axisAngle)=>{const r=axisAngle*Math.PI/180,dx=62*Math.cos(r),dy=62*Math.sin(r);return svg(kind,rotation).replace('</svg>','<line x1="'+(50-dx)+'" y1="'+(50-dy)+'" x2="'+(50+dx)+'" y2="'+(50+dy)+'" stroke="#d33" stroke-width="2.5" stroke-dasharray="5 3"/></svg>');};
const scaleSvg=(markup,scale)=>markup.replace(/<g transform="([^"]*)"/,(match,transform)=>'<g transform="translate(50 50) scale('+scale+') translate(-50 -50) '+transform+'"');
const featureSvg=(kind,rotation=0,fill=0,scale=1,inner=0)=>{let s=svg(kind,rotation).replace('fill="#eaf3ff"','fill="'+(['#eaf3ff','#9cc5ff','#1264d8','#f0b45a'][fill%4])+'"');s=scaleSvg(s,scale);const marks=['','<circle cx="50" cy="50" r="6" fill="#d33"/>','<path d="M35 50 H65" stroke="#d33" stroke-width="4"/>','<circle cx="30" cy="30" r="5" fill="#d33"/>','<circle cx="70" cy="30" r="5" fill="#d33"/>','<circle cx="70" cy="70" r="5" fill="#d33"/>','<circle cx="30" cy="70" r="5" fill="#d33"/>','<path d="M30 30 L70 70" stroke="#d33" stroke-width="4"/>','<path d="M30 70 L70 30" stroke="#d33" stroke-width="4"/>','<path d="M50 25 V75" stroke="#d33" stroke-width="4"/>','<path d="M25 50 H75" stroke="#d33" stroke-width="4"/>','<rect x="42" y="42" width="16" height="16" fill="#d33"/>','<circle cx="50" cy="30" r="5" fill="#d33"/>','<circle cx="50" cy="70" r="5" fill="#d33"/>','<path d="M30 30 L70 70 M30 70 L70 30" stroke="#d33" stroke-width="3"/>','<rect x="30" y="42" width="40" height="16" fill="#d33"/>'];return s.replace('</g></svg>',(marks[inner%marks.length]||'')+'</g></svg>');};
const polygonSides={tri:3,square:4,diamond:4,pent:5,hex:6,hept:7,oct:8};
const canonical=o=>JSON.stringify(o);
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0).toString(16).padStart(8,'0');};
const distractors=(answer,values,kind)=>{
 const out=[];
 for(const v of values){if(String(v)!==String(answer)&&!out.some(x=>String(x)===String(v)))out.push(v);}
 if(out.length<3)throw new Error('INSUFFICIENT_DISTRACTORS:'+kind);
 return out.slice(0,3);
};
const normalizePoly=cells=>{
 const transforms=[(x,y)=>[x,y],(x,y)=>[x,-y],(x,y)=>[-x,y],(x,y)=>[-x,-y],(x,y)=>[y,x],(x,y)=>[y,-x],(x,y)=>[-y,x],(x,y)=>[-y,-x]];
 return transforms.map(fn=>{const pts=cells.map(([x,y])=>fn(x,y)),minX=Math.min(...pts.map(p=>p[0])),minY=Math.min(...pts.map(p=>p[1]));return pts.map(([x,y])=>[x-minX,y-minY]).sort((a,b)=>a[1]-b[1]||a[0]-b[0]).map(p=>p.join(',')).join(';');}).sort()[0];
};
const buildHexominoes=()=>{
 let shapes=[[[0,0]]];
 for(let size=2;size<=6;size++){const next=new Map();for(const shape of shapes)for(const [x,y] of shape)for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const p=[x+dx,y+dy];if(shape.some(q=>q[0]===p[0]&&q[1]===p[1]))continue;const candidate=[...shape,p],key=normalizePoly(candidate);if(!next.has(key))next.set(key,key.split(';').map(v=>v.split(',').map(Number)));}shapes=[...next.values()];}
 return shapes;
};
const neg=v=>v.map(x=>-x),eq=(a,b)=>a.every((x,i)=>x===b[i]);
const foldCubeNet=cells=>{
 const key=(x,y)=>x+','+y,orient=new Map([[key(...cells[0]),{u:[1,0,0],v:[0,1,0],n:[0,0,1]}]]),queue=[cells[0]];
 while(queue.length){const [x,y]=queue.shift(),o=orient.get(key(x,y));for(const [dx,dy,dir] of [[1,0,'E'],[-1,0,'W'],[0,1,'S'],[0,-1,'N']]){if(!cells.some(p=>p[0]===x+dx&&p[1]===y+dy))continue;let z;if(dir==='E')z={u:neg(o.n),v:o.v,n:o.u};if(dir==='W')z={u:o.n,v:o.v,n:neg(o.u)};if(dir==='S')z={u:o.u,v:neg(o.n),n:o.v};if(dir==='N')z={u:o.u,v:o.n,n:neg(o.v)};const k=key(x+dx,y+dy),old=orient.get(k);if(old){if(!eq(old.n,z.n)||!eq(old.u,z.u)||!eq(old.v,z.v))return null;}else{orient.set(k,z);queue.push([x+dx,y+dy]);}}}
 if(orient.size!==6)return null;const normals=[...orient.values()].map(o=>o.n);if(new Set(normals.map(n=>n.join(','))).size!==6)return null;
 return cells.map(p=>orient.get(key(...p)));
};
const CUBE_NETS=buildHexominoes().filter(cells=>foldCubeNet(cells));
const cubeNetSvg=(cells,labels,target)=>{
 const minX=Math.min(...cells.map(p=>p[0])),minY=Math.min(...cells.map(p=>p[1])),maxX=Math.max(...cells.map(p=>p[0])),maxY=Math.max(...cells.map(p=>p[1])),size=34,pad=8;
 return '<svg viewBox="0 0 '+((maxX-minX+1)*size+pad*2)+' '+((maxY-minY+1)*size+pad*2)+'" role="img" aria-label="kuubi lahtivõte">'+cells.map(([x,y],i)=>'<rect x="'+(pad+(x-minX)*size)+'" y="'+(pad+(y-minY)*size)+'" width="'+size+'" height="'+size+'" fill="'+(i===target?'#ffd9d2':'#eaf3ff')+'" stroke="#1264d8" stroke-width="2"/><text x="'+(pad+(x-minX)*size+size/2)+'" y="'+(pad+(y-minY)*size+size/2+5)+'" text-anchor="middle" font-size="16" font-weight="700" fill="#17243a">'+labels[i]+'</text>').join('')+'</svg>';
};
const symmetryPolygon=(axisCount,variant,level)=>{
 const bases=[
  [[14,12],[32,9],[39,21],[29,34],[12,30]],
  [[11,18],[25,8],[38,16],[34,29],[18,37],[8,29]],
  [[17,9],[36,14],[31,25],[40,36],[19,33],[9,22]],
  [[10,13],[27,8],[39,19],[33,31],[21,38],[7,28]],
  [[13,10],[22,16],[38,12],[35,27],[24,36],[9,31]],
  [[8,20],[19,9],[34,13],[40,25],[27,37],[12,33]],
  [[15,8],[34,11],[39,28],[26,35],[11,29],[7,17]],
  [[9,14],[24,8],[37,17],[32,30],[17,38],[6,27]],
  [[12,9],[31,13],[39,23],[28,38],[15,32],[7,20]],
  [[16,11],[35,8],[38,22],[30,34],[13,37],[7,25]],
  [[9,17],[22,8],[38,14],[35,31],[19,36],[8,28]],
  [[14,8],[29,15],[40,20],[32,35],[18,33],[7,22]]
 ];
 const base=bases[variant%bases.length],morph=Math.floor(variant/bases.length);
 const motif=base.map(([x,y],i)=>[
  x+((((morph+1)*(i+3)*7)%9)-4)*0.55,
  y+((((morph+2)*(i+5)*5)%11)-5)*0.45
 ]);
 const reflect=(pts,axis)=>pts.map(([x,y])=>axis==='h'?[x,100-y]:[100-x,y]);
 const polygons=[];
 if(axisCount===0){
  polygons.push(motif);
 }else if(axisCount===1){
  polygons.push(motif,reflect(motif,'h'));
 }else{
  polygons.push(motif,reflect(motif,'h'),reflect(motif,'v'),reflect(reflect(motif,'h'),'v'));
 }
 const edges=polys=>polys.flatMap(poly=>poly.map((p,i)=>[p,poly[(i+1)%poly.length]]));
 const pointKey=p=>p.map(v=>Math.round(v*1000)/1000).join(',');
 const edgeKey=e=>[pointKey(e[0]),pointKey(e[1])].sort().join('|');
 const original=new Set(edges(polygons).map(edgeKey));
 const hasAxis=angle=>{
  const r=angle*Math.PI/180,co=Math.cos(2*r),si=Math.sin(2*r);
  const mapped=edges(polygons).map(([p,q])=>{
   const f=z=>{const x=z[0]-50,y=z[1]-50;return [50+co*x+si*y,50+si*x-co*y];};
   return [f(p),f(q)];
  });
  const transformed=new Set(mapped.map(edgeKey));
  return transformed.size===original.size&&[...original].every(k=>transformed.has(k));
 };
 const axes=[];for(let a=0;a<180;a++)if(hasAxis(a))axes.push(a);
 const paths=polygons.map(poly=>'<polygon points="'+poly.map(p=>p.join(',')).join(' ')+'"/>').join('');
 const svgText='<svg viewBox="0 0 100 100" role="img" aria-label="liitkujund"><g fill="#eaf3ff" stroke="#1264d8" stroke-width="2.4" stroke-linejoin="round">'+paths+'</g></svg>';
 return {axes,svg:svgText,polygons,rotation:0};
};
const CANDIDATE_CACHE=new Map(),POOL_CACHE=new Map(),TASK_HASH_CACHE=new WeakMap(),DIFFICULTY_CACHE=new WeakMap();
function candidates(type,level){
 const cacheKey=type+':'+level;if(CANDIDATE_CACHE.has(cacheKey))return CANDIDATE_CACHE.get(cacheKey);
 const out=[];
 const asks=ASK[type];
 if(type==='reverse-transformation'){
  const shapes=['l','asym','asym2','asym3','asym4','asym5','asym6','asym7','asym8','asym9','asym10','asym11'];
  const ops=[
   {kind:'rotate',value:45,label:'pööra 45° päripäeva'},
   {kind:'rotate',value:90,label:'pööra 90° päripäeva'},
   {kind:'rotate',value:135,label:'pööra 135° päripäeva'},
   {kind:'rotate',value:180,label:'pööra 180° päripäeva'},
   {kind:'mirror',value:0,label:'peegelda horisontaaltelje suhtes'},
   {kind:'mirror',value:45,label:'peegelda 45° diagonaaltelje suhtes'},
   {kind:'mirror',value:90,label:'peegelda vertikaaltelje suhtes'},
   {kind:'mirror',value:135,label:'peegelda 135° diagonaaltelje suhtes'}
  ];
  const depth=level,operationSets=[];
  const build=(prefix)=>{if(prefix.length===depth){operationSets.push(prefix);return;}for(let oi=0;oi<ops.length;oi++)build(prefix.concat(oi));};
  build([]);
  const apply=(angle,op)=>op.kind==='rotate'?(angle+op.value)%360:(2*op.value-angle+720)%360;
  for(let si=0;si<shapes.length;si++)for(let start=0;start<8;start++)for(let ci=0;ci<operationSets.length;ci++){
   const chain=operationSets[ci].map(i=>ops[i]),initial=start*45,final=chain.reduce((a,op)=>apply(a,op),initial);
   const answer=String(initial),wrong=[45,90,135].map(delta=>String((initial+delta)%360));
   const chainText=chain.map((op,i)=>(i+1)+'. '+op.label).join('; ');
   out.push({type,level,params:{type,level,kind:shapes[si],initial,final,chain:chain.map(op=>({kind:op.kind,value:op.value})),chainCode:operationSets[ci]},question:'Antud kujund läbis järgmised teisendused: '+chainText+'. Lõppasend on '+final+'°. Leia algasend enne kõiki teisendusi.<div class="shape-row">'+card(shapes[si],final)+'<span class="arrow-sep">←</span><span class="shape-card question-mark">?</span></div>',answer,choices:wrong,explanation:'Lahenda ahel tagurpidi. Lõppasend '+final+'°. Pööra iga pööramine vastassuunas ja peegeldus on iseenda pöördteisendus. Tagurpidi arvutus taastab algasendi '+initial+'°.'});
  }
 } else if(type==='sequence'){
  const symbols=['tri','square','diamond','pent','hex','hept','oct','arrow'];
  const patternLength=level===1?2:level===2?3:5;
  const sets=[];
  const buildPatterns=(prefix,remaining)=>{if(prefix.length===patternLength){sets.push(prefix);return;}for(const shape of remaining)buildPatterns([...prefix,shape],remaining.filter(x=>x!==shape));};
  buildPatterns([],symbols);
  for(let si=0;si<sets.length;si++)for(let phase=0;phase<sets[si].length;phase++)for(let ask=0;ask<asks.length;ask++)for(let form=0;form<4;form++){
   const p=sets[si];if(3+form<p.length)continue;const seq=Array.from({length:3+form},(_,i)=>p[(i+phase)%p.length]),answer=p[(3+form+phase)%p.length];
   out.push({type,level,params:{type,level,pattern:p,phase,ask,displayLength:3+form},question:asks[ask]+'<div class="shape-row">'+seq.map(x=>card(x)).join('')+'<span class="shape-card question-mark">?</span></div>',answer,choices:distractors(answer,SHAPES,'sequence'),explanation:'Jada tsükkel on '+p.join(' → ')+'. Nähtud '+seq.length+' elementi läbivad tsükli; järgmine element on '+answer+'.'});
  }
 } else if(type==='rotation'){
  const angles=level===1?[45,90,135,180]:level===2?[22.5,67.5,112.5,157.5,202.5,247.5,292.5,337.5]:[15,30,60,75,105,120,150,165,195,210,240,255];
  const shapes=['l','asym','asym2','asym3','asym4','asym5','asym6','asym7','asym8','asym9','asym10','asym11'];
  for(const kind of shapes)for(const start of Array.from({length:16},(_,i)=>i*22.5))for(const angle of angles)for(let ask=0;ask<asks.length;ask++){
   const expected=(start+angle)%360;
   out.push({type,level,params:{type,level,kind,start,angle,ask},question:asks[ask]+'<div class="shape-row">'+card(kind,start)+'<span class="arrow-sep">→</span><span class="shape-card question-mark">?</span></div><p class="muted">Pööra kujundit '+angle+'° päripäeva.</p>',answer:String(expected),choices:distractors(expected,[0,45,90,135,180,225,270,315],'rotation').map(Number),explanation:'Algasend on '+start+'°. Lisa päripäevane pööre '+angle+'°: '+start+'° + '+angle+'° = '+(start+angle)+'°. Täisringi 360° võrra taandades saad '+expected+'°. Kuju ei muutu.'});
  }
 } else if(type==='reflection'){
  const shapes=['l','asym','asym2','asym3','asym4','asym5','asym6','asym7','asym8','asym9','asym10','asym11'];
  const orientations=level===1?Array.from({length:8},(_,i)=>i*45):level===2?Array.from({length:16},(_,i)=>11.25+i*22.5):Array.from({length:24},(_,i)=>3.75+i*15);
  const axes=[0,30,45,60,90,120,135,150];
  const axisName=a=>a===0?'horisontaalne':a===45?'diagonaalne 45°':a===90?'vertikaalne':'diagonaalne 135°';
  for(let si=0;si<shapes.length;si++)for(let ai=0;ai<axes.length;ai++)for(let oi=0;oi<orientations.length;oi++){
   const kind=shapes[si],axisAngle=axes[ai],orientation=orientations[oi],ask=(si+ai+oi)%asks.length;
   const correct='mirror-'+axisAngle,perpendicular=(axisAngle+90)%180;
   const choices=['same','rotation-180','mirror-'+perpendicular];
   out.push({type,level,params:{type,level,kind,axisAngle,orientation,ask,shapeIndex:si,orientationStep:level===1?90:level===2?45:30},question:asks[ask]+' Peegeldustelg: '+axisName(axisAngle)+'.<div class="shape-row"><span class="shape-card">'+reflectionQuestionSvg(kind,orientation,axisAngle)+'</span><span class="arrow-sep">│</span><span class="shape-card question-mark">?</span></div>',answer:correct,choices,explanation:'Telg on '+axisName(axisAngle)+' ('+axisAngle+'°) ja algkuju orientatsioon '+orientation+'°. Peegeldamisel jääb iga punkt teljest sama kaugele, kuid teisele poole. Suunatud orientatsiooni kontrollarvutus: (2 × '+axisAngle+'° − '+orientation+'°) mod 360° = '+((2*axisAngle-orientation+360*4)%360)+'°. Õige teisenduse tunnus on '+correct+'.'});
  }
 } else if(type==='counting'){
  // Parameterized polygon cards, compound cards and line-intersection diagrams.
  const shapeKinds=['tri','square','diamond','pent','hex','hept','oct'];
  if(level===1){
   for(const kind of shapeKinds)for(let ask=0;ask<3;ask++)for(let variant=0;variant<12;variant++){
    const n=polygonSides[kind];
    out.push({type,level,params:{type,level,kind,ask,variant},question:['Mitu külge on kujundil?','Mitu külge kujundil kokku on?','Loenda kujundi kõik küljed.'][ask]+'<div class="shape-row">'+card(kind,variant*30)+'</div>',answer:n,choices:distractors(n,[n-2,n-1,n+1,n+2,n+3],'counting').map(Number),explanation:'Kujund on '+({tri:'kolmnurk',square:'ruut',diamond:'romb',pent:'viisnurk',hex:'kuusnurk',hept:'seitsenurk',oct:'kaheksanurk'}[kind]||kind)+'. Sellel on '+n+' külge ja '+n+' tippu. Iga külg ühendab kaht järjestikust tippu; vastus '+n+'.'});
   }
   const compoundSets=[];
   for(let i=0;i<shapeKinds.length;i++)for(let j=i;j<shapeKinds.length;j++)compoundSets.push([shapeKinds[i],shapeKinds[j]]);
   for(let i=0;i<shapeKinds.length;i++)for(let j=i;j<shapeKinds.length;j++)for(let k=j;k<shapeKinds.length;k++)compoundSets.push([shapeKinds[i],shapeKinds[j],shapeKinds[k]]);
   for(let ci=0;ci<compoundSets.length;ci++)for(let phr=0;phr<3;phr++){
    const kinds=compoundSets[ci],sideCounts=kinds.map(k=>polygonSides[k]),answer=sideCounts.reduce((sum,n)=>sum+n,0);
    const xs=kinds.length===2?[18,82]:[8,66,124],fills=['#eaf3ff','#b8d5fa','#f5d6a5'];
    const pieces=kinds.map((kind,i)=>svg(kind,(ci+i)%4*15).replace('fill="#eaf3ff"','fill="'+fills[i]+'"').replace('<svg viewBox="0 0 100 100"','<svg x="'+xs[i]+'" y="8" width="116" height="116" viewBox="0 0 100 100"')).join('');
    const diagram='<svg viewBox="0 0 250 132" role="img" aria-label="Kattuvad hulknurgad">'+pieces+'</svg>';
    const wrong=distractors(answer,[answer-sideCounts[sideCounts.length-1],answer+sideCounts[0],answer-1,answer+1,answer+2],'counting').map(Number);
    const names=kinds.map((kind,i)=>kind+': '+sideCounts[i]+' külge');
    const question=['Mitu külge on kõigil kujunditel kokku?','Liida kattuvate hulknurkade algsete külgede arv. Mitu külge on kokku?','Loenda iga hulknurga küljed eraldi ja leia koguarv.'][phr];
    out.push({type,level,params:{type,level,kind:'overlapping-compound',components:kinds,sideCounts,phr},question:question+'<div class="shape-row">'+diagram+'</div><p class="muted">Ristumiskohad ei jaga algseid külgi uuteks külgedeks.</p>',answer,choices:wrong,explanation:'Loenda iga kontuur eraldi: '+names.join(' + ')+'. Külgede koguarv = '+sideCounts.join(' + ')+' = '+answer+'. Ristumiskohad ei muuda hulknurkade algsete külgede arvu.'});
   }
  } else if(level===2){
   const sixPartSets=[];const buildSix=(prefix,remaining)=>{if(prefix.length===6){sixPartSets.push(prefix);return;}for(const kind of remaining)buildSix([...prefix,kind],remaining.filter(x=>x!==kind));};buildSix([],shapeKinds);
   for(let si=0;si<sixPartSets.length;si++){
    const kinds=sixPartSets[si],count=kinds.length,n=kinds.reduce((s,k)=>s+polygonSides[k],0),visual=kinds.map(k=>card(k)).join('');
    const askType=si%2,answer=askType? n:count;
    out.push({type,level,params:{type,level,kind:'six-shape-composition',components:kinds,askType},question:(askType?'Leia kuue eraldi kujundi külgede koguarv.':'Mitu eraldi kujundit on näidatud?')+'<div class="shape-row">'+visual+'</div>',answer,choices:distractors(answer,askType?[n-3,n-2,n-1,n+1,n+2]:[count-2,count-1,count+1,count+2,count+3],'counting').map(Number),explanation:askType?'Külgede arvud: '+kinds.map(k=>polygonSides[k]).join(' + ')+' = '+n+'.':'Iga eraldi suletud kontuur on üks kujund. Neid on '+count+'.'});
   }
   for(let a=0;a<shapeKinds.length;a++)for(let b=0;b<shapeKinds.length;b++)for(let relation=0;relation<3;relation++)for(let ask=0;ask<6;ask++){
    const count=relation===0?2:relation===1?3:4;
    const kinds=Array.from({length:count},(_,i)=>shapeKinds[(a+i*b+relation)%shapeKinds.length]);
    const n=kinds.reduce((s,k)=>s+polygonSides[k],0),askType=ask<3?0:1,phr=ask%3;
    const visual=kinds.map(k=>card(k)).join('');
    out.push({type,level,params:{type,level,a,b,relation,ask},question:(askType===0?['Mitu eraldi kujundit on kaardil?','Kui palju üksikuid kujundeid on näha?','Loenda kõik eraldi kujundid.'][phr]:['Mitu külge on kõigil kujunditel kokku?','Kui palju külgi on kujunditel kokku?','Liida kõigi kujundite küljed.'][phr])+'<div class="shape-row">'+visual+'</div>',answer:askType===0?count:n,choices:distractors(askType===0?count:n,[askType===0?count-1:n-1,askType===0?count+1:n+1,askType===0?count+2:n+2,askType===0?count+3:n+3],'counting').map(Number),explanation:askType===0?'Kaardil on '+count+' eraldi suletud kujundit. Loenda iga eraldi kontuur üks kord: vastus '+count+'.':'Kujundite külgede arvud on '+kinds.map(k=>polygonSides[k]).join(' + ')+'. Summa: '+kinds.map(k=>polygonSides[k]).join(' + ')+' = '+n+' külge.'});
   }
  } else {
   for(let intersections=1;intersections<=6;intersections++)for(let inner=0;inner<=5;inner++)for(let closed=1;closed<=4;closed++)for(let ask=0;ask<3;ask++){
    const answer=ask===0?intersections:ask===1?inner:closed;
    const lines='<svg viewBox="0 0 220 110" role="img" aria-label="joonte skeem"><g stroke="#1264d8" stroke-width="3" fill="none">'+Array.from({length:intersections},(_,i)=>{const x=18+i*32;return '<path d="M'+(x-8)+' 35 L'+(x+8)+' 67 M'+(x-8)+' 67 L'+(x+8)+' 35"/>';}).join('')+Array.from({length:inner},(_,i)=>'<path d="M'+(12+i*32)+' 12 L'+(28+i*32)+' 12"/>').join('')+'</g><g fill="#eaf3ff" stroke="#1264d8">'+Array.from({length:closed},(_,i)=>'<circle cx="'+(18+i*40)+'" cy="88" r="7"/>').join('')+'</g></svg>';
    out.push({type,level,params:{type,level,intersections,inner,closed,ask},question:(ask===0?'Mitu lõikepunkti on joonisel?':ask===1?'Mitu sisemist sirglõiku on kujutatud?':'Mitu suletud märgitud elementi on joonisel?')+'<div class="shape-row">'+lines+'</div>',answer,choices:distractors(answer,[answer-2,answer-1,answer+1,answer+2,answer+3],'counting').map(Number),explanation:ask===0?'Joonisel on '+intersections+' tegelikku ristumiskohta; iga ristumispaar loetakse ühe punktina. Vastus: '+intersections+'.':ask===1?'Sisemisi eraldi sirglõike on '+inner+'. Ära arvesta välispiiri. Vastus: '+inner+'.':'Märgitud suletud elemente on '+closed+'. Iga ring loetakse üheks elemendiks. Vastus: '+closed+'.'});
   }
  }
 } else if(type==='odd-one-out'){
  const groups={
   sides:{common:['square','diamond','rect','para'],out:['tri','pent','hex','hept','oct']},
   symmetry:{common:['tri','square','diamond','hex','oct'],out:['asym','l','hept','para']},
   'right-angles':{common:['tri','pent','hex','asym'],out:['square','rect','l']},
   composite:{common:['square','diamond','rect','para','kite','trapezoid'],out:['tri','pent','hex','hept','oct','asym','l','arrow']},
   closed:{common:['tri','square','diamond','pent','hex','oct'],out:['l']}
  };
  const prompts={sides:'külgede arv',symmetry:'peegelsümmeetria', 'right-angles':'täisnurkade olemasolu',closed:'suletus'};
  const levelCriteria=level===1?['sides','closed']:level===2?['symmetry','right-angles']:['composite'];
  for(const criterion of levelCriteria)for(let variant=0;variant<(criterion==='composite'?60:12);variant++)for(let oddIndex=0;oddIndex<4;oddIndex++)for(let ask=0;ask<asks.length;ask++)for(let rotation=0;rotation<12;rotation++){
   const group=groups[criterion],odd=group.out[variant%group.out.length],common=[...group.common];
   const combos=[];for(let a=0;a<common.length;a++)for(let b=a+1;b<common.length;b++)for(let d=b+1;d<common.length;d++)combos.push([common[a],common[b],common[d]]);
   const chosen=criterion==='composite'?combos[Math.floor(variant/group.out.length)%combos.length]:[common[(variant+0)%common.length],common[(variant+1)%common.length],common[(variant+2)%common.length]];
   const arr=[...chosen];arr.splice(oddIndex,0,odd);
   const answer=String(oddIndex),labels=['I','II','III','IV'];
   const prompt=criterion==='composite'
    ?'Leia kujund, mis ei vasta mõlemale tingimusele: kujund on nelinurk ja tal on peegelsümmeetria.'
    :asks[ask]+'<div class="shape-row">'+arr.map((kind,i)=>'<div>'+card(kind,rotation*30)+'<small>'+labels[i]+'</small></div>').join('')+'</div><p class="muted">Leia kujund, mille '+prompts[criterion]+' erineb ülejäänutest.</p>';
   const question=criterion==='composite'?prompt+'<div class="shape-row">'+arr.map((kind,i)=>'<div>'+card(kind,rotation*90)+'<small>'+labels[i]+'</small></div>').join('')+'</div>':prompt;
   const explanation=criterion==='composite'
    ?'Kontrolli kahte tingimust eraldi: kujund peab olema nelinurk ning sellel peab olema vähemalt üks peegelsümmeetriatelg. Kolm kujundit vastavad mõlemale tingimusele; üks ei vasta.'
    :criterion==='sides'?'Kolmel kujundil on sama arv külgi. Erandiks on valitud kujund, mille külgede arv on erinev.':criterion==='symmetry'?'Kolmel kujundil on vähemalt üks peegelsümmeetriatelg; ühel seda pole.':criterion==='right-angles'?'Kolmel kujundil puuduvad täisnurgad; ühel kujundil on täisnurk.':'Kolm kujundit on suletud, üks kujund on avatud.';
   out.push({type,level,params:{type,level,criterion,variant,oddIndex,ask,rotation,arr},question,answer,choices:['0','1','2','3'].filter(x=>x!==answer),explanation});
  }

 } else if(type==='composite-counting'){
  const rectSvg=(w,h,rot)=>'<svg viewBox="0 0 '+(40+w*12)+' '+(30+h*12)+'"><g transform="rotate('+rot+' '+(20+w*6)+' '+(15+h*6)+')"><rect x="20" y="15" width="'+(w*12)+'" height="'+(h*12)+'" fill="#eaf3ff" stroke="#1264d8" stroke-width="2"/>'+Array.from({length:w-1},(_,i)=>'<path d="M'+(32+i*12)+' 15 V'+(15+h*12)+'" stroke="#1264d8"/>').join('')+Array.from({length:h-1},(_,i)=>'<path d="M20 '+(27+i*12)+' H'+(20+w*12)+'" stroke="#1264d8"/>').join('')+'</g></svg>';
  const triSvg=(n,rot)=>{const P0=[140,10],P1=[140-n*8,10+n*12],P2=[140+n*8,10+n*12],mix=(a,b,t)=>[a[0]*(1-t)+b[0]*t,a[1]*(1-t)+b[1]*t],lines=[];for(let i=1;i<n;i++){const t=i/n;let A=mix(P0,P2,t),B=mix(P1,P2,t);lines.push('M'+A.join(' ')+' L'+B.join(' '));A=mix(P0,P1,t);B=mix(P2,P1,t);lines.push('M'+A.join(' ')+' L'+B.join(' '));A=mix(P1,P0,t);B=mix(P2,P0,t);lines.push('M'+A.join(' ')+' L'+B.join(' '));}return '<svg viewBox="0 0 280 280"><g transform="rotate('+rot+' 140 140)"><path d="M'+P0.join(' ')+' L'+P1.join(' ')+' L'+P2.join(' ')+' Z" fill="#eaf3ff" stroke="#1264d8" stroke-width="2"/><path d="'+lines.join(' ')+'" fill="none" stroke="#1264d8"/></g></svg>';};
  const ranges=level===1?{rect:[2,45],tri:[2,12]}:level===2?{rect:[46,89],tri:[13,23]}:{rect:[90,133],tri:[24,34]};
  const rectDistractors=(answer,w,h)=>[w*h,answer-1,answer+w+h].filter((v,i,a)=>v!==answer&&v>0&&a.indexOf(v)===i).slice(0,3);
  const triDistractors=(answer,n)=>[n*(n+1)/2,answer-1,answer+n].filter((v,i,a)=>v!==answer&&v>0&&a.indexOf(v)===i).slice(0,3);
  for(let w=ranges.rect[0];w<=ranges.rect[1];w++)for(let h=ranges.rect[0];h<=ranges.rect[1];h++)for(const rot of [0,180])for(let phr=0;phr<3;phr++){
   const answer=w*(w+1)*h*(h+1)/4,question=['Mitu ristkülikut on ruudustikus kokku?','Loenda kõik võimalikud ristkülikud, mille küljed järgivad ruudustiku jooni.','Kui palju erineva suurusega ristkülikuid saab joonisel moodustada?'][phr];
   out.push({type,level,params:{type,level,kind:'rectangles',w,h,rot,phr},question:question+'<div class="shape-row">'+rectSvg(w,h,rot)+'</div>',answer,choices:rectDistractors(answer,w,h),explanation:'Ruudustikus on '+w+' veergu ja '+h+' rida. Vertikaalseid piirjooni on '+(w+1)+', valida saab C('+(w+1)+', 2) = '+(w*(w+1)/2)+'. Horisontaalseid piirjooni on '+(h+1)+', valida saab C('+(h+1)+', 2) = '+(h*(h+1)/2)+'. Korrutis: '+(w*(w+1)/2)+' × '+(h*(h+1)/2)+' = '+answer+' ristkülikut.'});
  }
  for(let n=ranges.tri[0];n<=ranges.tri[1];n++)for(const rot of [0,90,180,270])for(let phr=0;phr<3;phr++){
   const answer=Math.floor(n*(n+2)*(2*n+1)/8),question=['Mitu kolmnurka on jaotatud suure kolmnurga sees?','Loenda kõik väikesed ja suuremad kolmnurgad joonisel.','Kui palju kolmnurki saab joonisel moodustada?'][phr];
   out.push({type,level,params:{type,level,kind:'triangles',n,rot,phr},question:question+'<div class="shape-row">'+triSvg(n,rot)+'</div>',answer,choices:triDistractors(answer,n),explanation:'Kolmnurga jaotuse sammude arv n = '+n+'. Kasuta valemit floor(n(n+2)(2n+1)/8): floor('+n+' × '+(n+2)+' × '+(2*n+1)+' / 8) = '+answer+'. See hõlmab kõiki suurusi, mitte ainult väikseid osi.'});
  }
 } else if(type==='cube-net'){
  const asks=['Milline tahk asub märgitud tahu vastas?','Leia tahk, mis jääb märgitud tahu vastasküljele.','Milline number paikneb kuubis märgitud tahuga vastastikku?'];
  const branchCount=cells=>cells.filter(([x,y])=>cells.filter(([a,b])=>Math.abs(a-x)+Math.abs(b-y)===1).length>=3).length;
  const nets=CUBE_NETS.map((cells,net)=>({cells,net,branches:branchCount(cells)})).filter(n=>level===1?n.branches===0:level===2?n.branches===1:n.branches>=2);
  const labelings=[];const buildLabels=(prefix,remaining)=>{if(!remaining.length){labelings.push(prefix);return;}for(let i=0;i<remaining.length;i++)buildLabels([...prefix,remaining[i]],remaining.filter((_,j)=>j!==i));};buildLabels([],['1','2','3','4','5','6']);
  for(const {cells,net} of nets){
   const orient=foldCubeNet(cells);
   for(const labels of labelings)for(let target=0;target<6;target++)for(let ask=0;ask<3;ask++){
    const normal=orient[target].n,opposite=orient.findIndex(o=>eq(o.n,neg(normal))),answer=labels[opposite],wrong=labels.filter((v,i)=>i!==opposite).slice(0,3);
    out.push({type,level,params:{type,level,net,labels,target,ask,cells,branchCount:branchCount(cells)},question:asks[ask]+'<div class="shape-row">'+cubeNetSvg(cells,labels,target)+'</div><p class="muted">Roosa tahk on märgitud tahk.</p>',answer,choices:wrong,explanation:'Märgitud tahk on '+labels[target]+'. Selle normaalvektor on ['+normal.join(', ')+']; vastastahul on vastassuunaline vektor ['+neg(normal).join(', ')+'], mis kuulub tahule '+answer+'.'});
   }
  }
 } else if(type==='cube-net-validity'){
  const asks=['Millist kuubivarianti ei saa antud lahtivõttest kokku panna?','Vali kuubijoonis, mis ei saa selle lahtivõtte põhjal tekkida.','Milline kolme nähtava tahu kombinatsioon on võimatu?'];
  const triples=arr=>{const out=[];for(let i=0;i<arr.length;i++)for(let j=i+1;j<arr.length;j++)for(let k=j+1;k<arr.length;k++)out.push([arr[i],arr[j],arr[k]]);return out;};
  const branchCount=cells=>cells.filter(([x,y])=>cells.filter(([a,b])=>Math.abs(a-x)+Math.abs(b-y)===1).length>=3).length;
  const nets=CUBE_NETS.map((cells,net)=>({cells,net,branches:branchCount(cells)})).filter(n=>level===1?n.branches===0:level===2?n.branches===1:n.branches>=2);
  const labelings=[];const buildLabels=(prefix,remaining)=>{if(!remaining.length){labelings.push(prefix);return;}for(let i=0;i<remaining.length;i++)buildLabels([...prefix,remaining[i]],remaining.filter((_,j)=>j!==i));};buildLabels([],['1','2','3','4','5','6']);
  for(const {cells,net} of nets){const orient=foldCubeNet(cells);for(const labels of labelings){
   const opposites=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(eq(orient[i].n,neg(orient[j].n)))opposites.push([labels[i],labels[j]]);
   const all=triples(labels),invalid=all.filter(t=>opposites.some(pair=>pair.every(v=>t.includes(v)))),valid=all.filter(t=>!invalid.includes(t));
   for(const triple of invalid)for(let ask=0;ask<3;ask++){const answer=triple.join('/'),wrong=valid.slice(0,3).map(t=>t.join('/'));out.push({type,level,params:{type,level,net,labels,invalid:triple,ask,cells,branchCount:branchCount(cells)},question:asks[ask]+'<div class="shape-row">'+cubeNetSvg(cells,labels,null)+'</div><p class="muted">Iga vastusevariant näitab kolme kõrvuti nähtavat tahku.</p>',answer,choices:wrong,explanation:'Kombinatsioon '+triple.join('/')+' sisaldab vastastahkude paari '+opposites.find(pair=>pair.every(v=>triple.includes(v))).join(' ↔ ')+'. Kuubi kolmel nähtaval tahul ei saa vastastahud korraga esineda, seega see variant võimatu.'});}
  }}
 } else if(type==='matrix'){
  const rules=['union','remove','intersection','subtract','rotation','fill','dual-axis'];
  const labels={union:'Ühendamine (OR)',remove:'Sümmeetriline vahe (XOR)',intersection:'Ühisosa (AND)',subtract:'Hulkade vahe A \\ B',rotation:'Pööramine',fill:'Täidise muutmine'};
  const componentRules=['union','remove','intersection','subtract'];
  const apply=(rule,a,b)=>rule==='union'?(a|b):rule==='remove'?(a^b):rule==='intersection'?(a&b):rule==='subtract'?(a&(~b&15)):(a+b)%4;
  const drawCell=(rule,v,kind)=>{
   if(componentRules.includes(rule)){
    const parts=[['circle',22,22],['rect',68,22],['tri',22,68],['diamond',68,68]];
    const body=parts.map(([shape,x,y],i)=>{if(!(v&(1<<i)))return '';if(shape==='circle')return '<circle cx="'+x+'" cy="'+y+'" r="13"/>';if(shape==='rect')return '<rect x="'+(x-12)+'" y="'+(y-12)+'" width="24" height="24"/>';if(shape==='tri')return '<polygon points="'+x+','+(y-15)+' '+(x+14)+','+(y+12)+' '+(x-14)+','+(y+12)+'"/>';return '<polygon points="'+x+','+(y-15)+' '+(x+15)+','+y+' '+x+','+(y+15)+' '+(x-15)+','+y+'"/>';}).join('');
    return '<svg viewBox="0 0 100 100" role="img" aria-label="Koondkujund"><g fill="#9cc5ff" stroke="#1264d8" stroke-width="3">'+body+'</g></svg>';
   }
   const angles=[0,90,180,270],fills=['#eaf3ff','#9cc5ff','#1264d8','#f0b45a'];
   if(rule==='dual-axis'){const [angle,fill]=String(v).split('|').map(Number);return svg(kind,angle).replace('fill="#eaf3ff"','fill="'+fills[fill%4]+'"');}
   if(rule==='rotation')return svg(kind,angles[v%4]);
   return svg(kind).replace('fill="#eaf3ff"','fill="'+fills[v%4]+'"');
  };
  const cellHtml=(rule,v,kind)=>'<div class="matrix-cell shape-card">'+drawCell(rule,v,kind)+'</div>';
  const componentValues=level===1?[1,2,4,8]:level===2?[3,5,6,9,10,12]:[7,11,13,14,15];
  const opSets=[
   {rule:'union',values:componentValues},
   {rule:'remove',values:componentValues},
   ...(level>=2?[{rule:'intersection',values:componentValues}]:[]),
   ...(level>=3?[{rule:'subtract',values:componentValues}]:[]),
   {rule:'rotation',values:[0,1,2,3]},
   {rule:'fill',values:[0,1,2,3]}
  ];
  for(const spec of opSets)for(const kind of ((spec.rule==='rotation')?(level===1?['l']:level===2?['asym']:['arrow']):(componentRules.includes(spec.rule)?['components']:(level===1?['tri','square']:level===2?['pent','hex']:['arrow','diamond']))))for(const a0 of spec.values)for(const b0 of spec.values)for(const c0 of spec.values)for(const d0 of spec.values)for(let ask=0;ask<1;ask++){
   const rule=spec.rule, ab=apply(rule,a0,b0), cd=apply(rule,c0,d0), ac=apply(rule,a0,c0), bd=apply(rule,b0,d0), answer=apply(rule,ac,bd);
   if(componentRules.includes(rule)){
    const pairs=[[a0,b0],[c0,d0],[a0,c0],[b0,d0]];
    if(rule==='intersection'&&!pairs.every(([x,y])=>(x&y)!==0))continue;
    if(rule==='subtract'&&!pairs.every(([x,y])=>(x&(~y&15))!==0&&(y&(~x&15))!==0))continue;
    if((rule==='union'||rule==='remove')&&!pairs.some(([x,y])=>(x&y)!==0))continue;
   }
   const vals=[a0,b0,ab,c0,d0,cd,ac,bd];
   if(new Set(vals).size<3)continue;
   const distract=[];
   if(componentRules.includes(rule)){
    const alternatives=rule==='intersection'
      ?[apply('remove',ac,bd),apply('union',ac,bd),apply('subtract',ac,bd)]
      :rule==='subtract'
       ?[apply('intersection',ac,bd),apply('remove',ac,bd),apply('union',ac,bd)]
       :[apply(rule==='union'?'remove':'union',ac,bd)];
    for(const v of alternatives)if(v!==answer&&!distract.includes(v))distract.push(v);
    for(const bit of [1,2,4,8]){const v=answer^bit;if(v!==answer&&!distract.includes(v))distract.push(v);}
   }else{
    for(const delta of [1,2,3]){const v=(answer+delta)%4;if(v!==answer&&!distract.includes(v))distract.push(v);}
   }
   if(distract.length<3)continue;
   const choices=distract.slice(0,3).map(String);
   const matrixVals=[a0,b0,ab,c0,d0,cd,ac,bd,null];
   const cells=matrixVals.map((v,idx)=>idx===8?'<div class="matrix-cell question-mark">?</div>':cellHtml(rule,v,kind)).join('');
   const ruleLabel=labels[rule];
   const explain=rule==='union'?'Ühendamine (OR): puuduvasse lahtrisse kuuluvad mõlema lähteruudu osad. '+ac+' OR '+bd+' = '+answer+'.':rule==='remove'?'Sümmeetriline vahe (XOR): alles jäävad osad, mis esinevad täpselt ühes lähteruudus. '+ac+' XOR '+bd+' = '+answer+'.':rule==='intersection'?'Ühisosa (AND): alles jäävad ainult mõlemas lähteruudus esinevad osad. '+ac+' AND '+bd+' = '+answer+'.':rule==='subtract'?'Hulkade vahe A \\ B: esimesest hulgast eemaldatakse teises hulgas esinevad osad. '+ac+' \\ '+bd+' = '+answer+'.':'Täidise indeksite reegel: ('+ac+' + '+bd+') moodul 4 = '+answer+'. Vastav täidis on indeksiga '+answer+'.';
   out.push({type,level,params:{type,level,rule,kind,a0,b0,c0,d0,ask},rule,ruleChoices:rules.filter(x=>x!=='dual-axis'),question:['Milline kujund täiendab maatriksit?','Leia maatriksi puuduv lahter.','Milline joonis järgib sama reeglit ridades ja veergudes?'][ask]+'<div class="matrix-grid">'+cells+'</div>',answer:String(answer),choices,explanation:explain});
  }
  // Dual-rule 3×3 matrices: horizontal rows encode rotation; vertical columns encode fill.
  const dualShapes=['l','asym','asym2','asym3','asym4','asym5','asym6','asym7','asym8','asym9','asym10','asym11'];
  for(const kind of dualShapes)for(const baseRotation of (level===1?[0,45,90,135]:level===2?[15,60,105,150]:[30,75,120,165]))for(const baseFill of [0,1,2,3])for(const rotationStep of [45,90,135,180])for(const fillStep of [1,2,3]){
   const rotation=(baseRotation+2*rotationStep)%360,fill=(baseFill+2*fillStep)%4;
   const cell=(r,col)=>{const angle=(baseRotation+col*rotationStep)%360,f=(baseFill+r*fillStep)%4;return '<div class="matrix-cell shape-card">'+svg(kind,angle).replace('fill="#eaf3ff"','fill="'+['#eaf3ff','#9cc5ff','#1264d8','#f0b45a'][f]+'"')+'</div>';};
   const cells=Array.from({length:3},(_,r)=>Array.from({length:3},(_,col)=>r===2&&col===2?'<div class="matrix-cell question-mark">?</div>':cell(r,col)).join('')).join('');
   const allRot=[0,45,90,135,180,225,270,315],wrongRot=allRot.filter(x=>x!==rotation).slice(0,2),wrongFill=[0,1,2,3].find(x=>x!==fill);
   const answer=rotation+'|'+fill,choices=[wrongRot[0]+'|'+fill,wrongRot[1]+'|'+fill,rotation+'|'+wrongFill];
   const question='Täida 3×3 maatriks kahe reegli järgi. Ridades pöördub kujund vasakult paremale '+rotationStep+'°. Veergudes muutub täidis ülevalt alla sammuga '+fillStep+'.<div class="matrix-grid">'+cells+'</div>';
   out.push({type,level,params:{type,level,rule:'dual-axis',kind,baseRotation,baseFill,rotationStep,fillStep,expectedRotation:rotation,expectedFill:fill},rule:'dual-axis',ruleChoices:['dual-axis'],question,answer,choices,explanation:'Kontrolli mõlemat sõltumatut seaduspära. Reas peab pöördenurk olema '+rotation+'°; veerus peab täidise indeks olema '+fill+'. Õige lahter ühendab mõlemad tulemused.'});
  }
 } else if(type==='analogy'){
  const shapes=['l','asym','asym2','asym3','asym4','asym5','asym6','asym7','asym8','asym9','asym10','asym11'];
  const transformSets=level===1
   ?[['rotate-90'],['mirror-v'],['mirror-h'],['fill-dark']]
   :level===2
    ?[['rotate-90','fill-dark'],['mirror-v','fill-dark'],['mirror-h','fill-dark'],['rotate-90','mirror-v','fill-dark']]
    :[['rotate-90','mirror-v','fill-dark'],['rotate-90','mirror-h','fill-dark'],['mirror-v','mirror-h','fill-dark'],['rotate-90','mirror-v','mirror-h','fill-dark']];
  const code=ops=>ops.join('+');
  const label=ops=>ops.map(op=>op==='rotate-90'?'pööra 90°':op==='mirror-v'?'peegelda vertikaalselt':op==='mirror-h'?'peegelda horisontaalselt':'muuda täidis tumedaks').join(' ning ');
  const render=(kind,ops,angle)=>{
   const has=op=>ops.includes(op);
   let mark=svg(kind,(angle+(has('rotate-90')?90:0))%360,has('mirror-v'),has('mirror-h'));
   if(has('fill-dark'))mark=mark.replace('fill="#eaf3ff"','fill="#1264d8"');
   return mark;
  };
  for(let ti=0;ti<transformSets.length;ti++)for(const kind of shapes)for(const target of shapes)for(let sourceAngle of [0,90,180,270])for(let targetAngle of [0,90,180,270])for(let ask=0;ask<3;ask++){
   if(kind===target)continue;
   const ops=transformSets[ti],answer=code(ops),choices=transformSets.filter((_,i)=>i!==ti).map(code);
   out.push({type,level,params:{type,level,transform:answer,kind,target,sourceAngle,targetAngle,ask},question:['Rakenda kujundile C sama teisenduste kombinatsioon nagu A → B.','Leia kujundi C tulemus, kui A → B näitab teisendusreeglit.','Milline kujutis näitab kujundi C tulemuse sama teisenduste kombinatsiooni rakendamisel?'][ask]+'<div class="shape-row"><div>A'+card(kind,sourceAngle)+'</div><span>→</span><div>B'+render(kind,ops,sourceAngle)+'</div><span class="arrow-sep">|</span><div>C'+card(target,targetAngle)+'</div><span>→</span><div>?</div></div>',answer,choices,explanation:'A → B teisendusjada on: '+label(ops)+'. Rakenda sama järjekorras kujundile C (algorientatsioon '+targetAngle+'°). Vali tulemus, kus kõik '+ops.length+' teisendus'+(ops.length===1?' on rakendatud':'ed on rakendatud')+'.'});
  }
 } else if(type==='feature-sequence'){
  const shapes=level===2?['tri','square','diamond','pent','hex','arrow','l','asym','asym2','asym3','asym4','asym5']:['l','asym','asym2','asym3','asym4','asym5','asym6','asym7','asym8','asym9','asym10','asym11']; // Rotation-bearing levels require asymmetric silhouettes.
  for(const kind of shapes)for(let start=0;start<4;start++)for(let step=1;step<=3;step++)for(let ask=0;ask<3;ask++){
   if(level===1){
    for(let inner=0;inner<16;inner++){
     const seq=[0,1,2,3].map(i=>(start+i*step*90)%360),answer=String((start+4*step)%4*90);
     const distract=['0','90','180','270'].filter(x=>x!==answer);
     out.push({type,level,params:{type,level,feature:'rotation',kind,start,step,inner,ask},question:ASK[type][ask]+'<div class="shape-row">'+seq.map(a=>'<span class="shape-card">'+featureSvg(kind,a,0,1,inner)+'</span>').join('')+'<b>?</b></div>',answer,choices:distract,explanation:'Iga samm pöörab kujundit '+(step*90)+'° päripäeva. Viimane nähtud nurk on '+((start+3*step)%4*90)+'°; järgmine on ('+((start+3*step)%4*90)+'° + '+(step*90)+'°) mod 360° = '+((start+4*step)%4*90)+'°. Sisemine märk jääb samaks.'});
    }
   }else if(level===2){
    for(let inner=0;inner<12;inner++){
     const seq=[0,1,2,3].map(i=>(start+i*step)%4),fillNext=(start+4*step)%4,innerNext=inner,answer='fill:'+fillNext+':'+innerNext;
     const distract=['fill:'+((fillNext+1)%4)+':'+innerNext,'fill:'+((fillNext+2)%4)+':'+innerNext,'fill:'+((fillNext+3)%4)+':'+innerNext];
     out.push({type,level,params:{type,level,feature:'fill-and-marker',kind,start,step,inner,ask},question:ASK[type][ask]+'<div class="shape-row">'+seq.map(v=>'<span class="shape-card">'+featureSvg(kind,0,v,1,inner)+'</span>').join('')+'<b>?</b></div>',answer,choices:distract,explanation:'Täidise indeks suureneb igal sammul '+step+' võrra moodulis 4. Järgmine täidis on ('+((start+3*step)%4)+' + '+step+') mod 4 = '+fillNext+'. Sisemine märk püsib indeksil '+innerNext+'.'});
    }
   }else{
    for(let inner=0;inner<12;inner++){
     const seq=[0,1,2,3].map(i=>'<span class="shape-card">'+featureSvg(kind,(start+i*step*90)%360,(start+i*step)%4,1,(inner+i)%16)+'</span>').join('');
     const answer=((start+4*step)%4*90)+':'+((start+4*step)%3)+':'+((inner+4)%16);
     const [angleNext,fillNext,innerNext]=answer.split(':').map(Number);const wrong=[((angleNext+90)%360)+':'+fillNext+':'+innerNext,angleNext+':'+((fillNext+1)%4)+':'+innerNext,angleNext+':'+fillNext+':'+((innerNext+1)%3)];
     out.push({type,level,params:{type,level,feature:'combined',kind,start,step,inner,ask},question:ASK[type][ask]+'<div class="shape-row">'+seq+'<b>?</b></div>',answer,choices:wrong,explanation:'Arvuta tunnused eraldi: pöördenurk ('+start+' + 4×'+step+') mod 4 × 90° = '+angleNext+'°; täidis ('+start+' + 4×'+step+') mod 3 = '+fillNext+'; sisemine märk ('+inner+' + 4) mod 3 = '+innerNext+'. Koondvastus: '+answer+'.'});
    }
   }
  }
 } else if(type==='paper-fold'){
  const asks=['Milline kujutis tekib pärast paberi täielikku lahtivoltimist?','Vali õige lahtivolditud paber.','Kuhu jäävad lõiked, kui paber uuesti lahti teha?'];
  const encode=(cut,points)=>cut+'|'+points.map(p=>p.join(',')).sort().join(';');
  const uniquePoints=points=>[...new Map(points.map(p=>[p.join(','),p])).values()];
  const unfold=(fold,marks)=>{
   const points=[];
   for(const [x,y] of marks){
    if(fold==='vertical')points.push([x,y],[120-x,y]);
    else if(fold==='vertical-horizontal')points.push([x,y],[120-x,y],[x,120-y],[120-x,120-y]);
   }
   return uniquePoints(points).sort((a,b)=>a[1]-b[1]||a[0]-b[0]);
  };
  const cutSvg=(cut,x,y)=>cut==='hole'?'<circle cx="'+x+'" cy="'+y+'" r="5" fill="#d33"/>':'<rect x="'+(x-5)+'" y="'+(y-5)+'" width="10" height="10" fill="#d33"/>';
  const foldedSvg=(fold,cut,marks)=>'<svg viewBox="0 0 120 120" role="img" aria-label="kokkuvolditud paber"><rect x="10" y="10" width="'+(fold==='vertical'?50:50)+'" height="'+(fold==='vertical'?100:50)+'" fill="#eaf3ff" stroke="#1264d8" stroke-width="2"/>'+(fold==='vertical-horizontal'?'<path d="M10 60 H60" stroke="#1264d8" stroke-dasharray="4 3"/>':'')+marks.map(([x,y])=>cutSvg(cut,x,y)).join('')+'</svg>';
  const unfoldedSvg=(cut,points)=>'<svg viewBox="0 0 120 120" role="img" aria-label="lahtivolditud paber"><rect x="10" y="10" width="100" height="100" fill="#fff" stroke="#1264d8" stroke-width="2"/>'+points.map(([x,y])=>cutSvg(cut,x,y)).join('')+'</svg>';
  const grid=Array.from({length:40},(_,i)=>15+i*0.85);const config=level===1?{fold:'vertical',xs:grid,ys:grid,markCount:1}:level===2?{fold:'vertical-horizontal',xs:grid,ys:grid,markCount:1}:{fold:'vertical-horizontal',xs:grid,ys:grid,markCount:2};
  const {fold,xs,ys,markCount}=config;
  for(let xi=0;xi<xs.length;xi++)for(let yi=0;yi<ys.length;yi++)for(let variant=0;variant<(markCount===1?1:Math.min(3,xs.length-1));variant++)for(const cut of ['hole','square'])for(let ask=0;ask<3;ask++){
   const marks=[[xs[xi],ys[yi]]];
   if(markCount===2){const x2=xs[(xi+variant+1)%xs.length],y2=ys[(yi+variant+2)%ys.length];if(x2===marks[0][0]&&y2===marks[0][1])continue;marks.push([x2,y2]);}
   const points=unfold(fold,marks),answer=encode(cut,points);
   const one=encode(cut,marks),wrongAxis=encode(cut,unfold('vertical',marks)),missing=encode(cut,points.slice(0,-1));
   const shifted=encode(cut,unfold(fold,marks.map(([x,y])=>[Math.min(50,x+10),y])));
   const pool=[one,wrongAxis,missing,shifted].filter(v=>v!==answer);
   const choices=[...new Set(pool)].slice(0,3);
   while(choices.length<3){const dx=choices.length+1,alt=encode(cut,unfold(fold,marks.map(([x,y])=>[Math.max(20,x-dx*5),y])));if(alt!==answer&&!choices.includes(alt))choices.push(alt);else break;}
   if(choices.length!==3||new Set([answer,...choices]).size!==4)continue;
   const instruction=fold==='vertical'?'Voldi paber üks kord vertikaalselt pooleks.':'Voldi paber vertikaalselt ja seejärel horisontaalselt pooleks.';
   const countText=markCount===2?'Lõika volditud paberisse kaks eraldi kohta.':'Tee volditud paberisse üks lõige.';
   out.push({type,level,params:{type,level,fold,marks,cut,ask,markCount},question:asks[ask]+'<div class="shape-row">'+foldedSvg(fold,cut,marks)+'</div><p class="muted">'+instruction+' '+countText+' Punased märgid näitavad lõikekohti volditud pakil.</p>',answer,choices,explanation:fold==='vertical'?'Algne lõige asub koordinaatidel ('+marks.map(p=>p.join(', ')).join(') ja (')+'). Vertikaalne volt peegeldab x-koordinaadi valemiga 120 − x. Lõplikud asukohad: '+points.map(p=>'('+p.join(', ')+')').join(', ')+'. Kokku '+points.length+' asukohta.':markCount===1?'Algne lõige ('+marks[0].join(', ')+') peegeldub vertikaalselt ja horisontaalselt. Neli lõplikku asukohta: '+points.map(p=>'('+p.join(', ')+')').join(', ')+'. Kokku '+points.length+' koopiat.':'Kaks algset lõiget on '+marks.map(p=>'('+p.join(', ')+')').join(' ja ')+'. Iga lõige annab kahe ristuva voldi tõttu neli asukohta. Lõplikud unikaalsed asukohad: '+points.map(p=>'('+p.join(', ')+')').join(', ')+'. Kokku '+points.length+' koopiat.'});
  }
 } else if(type==='symmetry'){
  // Count symmetry axes from the complete polygon-edge geometry of composite figures.
  for(let targetAxes=0;targetAxes<=2;targetAxes++)for(let localVariant=0;localVariant<700;localVariant++){
   const variant=(level-1)*700+localVariant,built=symmetryPolygon(targetAxes,variant,level);
   const answer=String(built.axes.length);
   const asks=['Mitu sümmeetriatelge on liitkujundil?','Loenda kogu kujundi peegeldussümmeetria teljed.','Leia liitkujundi kõigi sümmeetriatelgede arv.'];
   const ask=(variant+targetAxes)%asks.length;
   out.push({type,level,params:{type,level,targetAxes,variant,componentCount:built.polygons.length,rotation:built.rotation,axisAngles:built.axes},question:asks[ask]+'<div class="shape-row"><span class="shape-card">'+built.svg+'</span></div>',answer,choices:distractors(answer,['0','1','2','3','4','5','6','8'],'symmetry'),explanation:'Liitkujund koosneb '+built.polygons.length+' hulknurgast. Kontrollitud telgede suunad (0°–179°): '+(built.axes.length?built.axes.join('°, ')+'°':'ühtegi telge ei leitud')+'. Ainult teljed, mis peegeldavad kogu servade hulka iseendale, loetakse. Kokku '+built.axes.length+' telge.'});
  }
 } else if(type==='underdetermined'){
  // All levels contain insufficient, inferable and contradictory evidence.
  // Difficulty comes from the angle vocabulary and number of possible cases,
  // never from a fixed answer associated with a level.
  const asks=['Kas järgmise pöördenurga saab reegli järgi üheselt määrata?','Kas esitatud kujundite põhjal saab kindlalt leida järgmise pöörde?','Kas informatsiooni piisab ühe järgmise asendi määramiseks?'];
  const angleSets={1:[30,45,60,90,120,135,150,180],2:[30,45,60,75,90,105,120,135,150,180],3:[15,30,45,60,75,90,105,120,135,150,165,180]};
  const deltas=angleSets[level],starts=Array.from({length:360},(_,i)=>i),kind='asym';
  const distractorAngles=[45,60,90,120,135,180,225,240,270,315];
  const push=(start,delta,secondDelta,visible,ask)=>{
   const angle=i=>(start+i*delta)%360;
   const answer=visible===1||visible===3&&secondDelta!==delta?'Ei':'Jah, '+delta+'°';
   const observed=visible===1?[]:visible===2?[delta]:[delta,secondDelta];
   const sequence=Array.from({length:visible},(_,i)=>card(kind,angle(i))).join('');
   const wrongAngles=distractorAngles.filter(x=>x!==delta),offset=(start+ask*3+visible)%wrongAngles.length;
   const threeWrong=[0,1,2].map(i=>'Jah, '+wrongAngles[(offset+i)%wrongAngles.length]+'°');
   const choices=answer==='Ei'?threeWrong:['Ei',...threeWrong.slice(0,2)];
   const explanation=visible===1
    ?'Näha on ainult algasend. Ühtegi pöördesammu pole vaadeldud; sama reegliga sobib mitu võimalikku pöördenurka, seega vastus ei ole määratav.'
    :visible===2
    ?'Üks pöördesamm on vaadeldud. Selle nurk on '+delta+'°. Tingimus ütleb, et igal sammul kasutatakse sama nurka, seega järgmine pööre on üheselt määratud.'
    :secondDelta===delta
    ?'Mõlema vaadeldud sammu nurk on '+delta+'°. Need sobivad konstantse pöördenurga reegliga, seega järgmine pööre on üheselt määratud.'
    :'Vaadeldud pöördenurgad on '+delta+'° ja '+secondDelta+'°. Need erinevad, mistõttu andmed ei vasta konstantse pöördenurga reeglile ja üht järgmist asendit ei saa selle reegli põhjal määrata.';
   out.push({type,level,params:{type,level,kind,caseType:visible===1?'insufficient':visible===2?'inferable':secondDelta===delta?'consistent':'contradictory',visible,start,delta,secondDelta:secondDelta??null,ask,observedDeltas:observed,availableDeltas:deltas},question:asks[ask]+'<p>Igal sammul pööratakse kujundit sama nurga võrra.</p><div class="shape-row">'+sequence+'<b>?</b></div>',answer,choices,explanation});
  };
  for(let si=0;si<starts.length;si++)for(let di=0;di<deltas.length;di++)for(let ask=0;ask<asks.length;ask++){
   const start=starts[si],delta=deltas[di];
   push(start,delta,null,1,ask);
   push(start,delta,null,2,ask);
   const other=deltas[(di+1)%deltas.length];
   push(start,delta,other,3,ask);
   if(level===3)push(start,delta,delta,3,(ask+1)%asks.length);
  }
 
 }
 const result=[...new Map(out.map(x=>[JSON.stringify([x.question,x.answer,[...x.choices].map(String).sort()]),x])).values()];CANDIDATE_CACHE.set(cacheKey,result);return result;
}
function makeItem(raw){
 let choices=raw.choices.map(String);
 const answer=String(raw.answer);
 choices=distractors(answer,choices,raw.type);
 const all=shuffle([answer,...choices]);
 return {type:raw.type,level:raw.level,skill:raw.type,params:raw.params,question:raw.question,answer,options:all.map(v=>({value:v,label:raw.type==='odd-one-out'?['I','II','III','IV'][Number(v)]:(raw.type==='matrix'?'':v),svg:optionSvg(raw,v)})),explanation:raw.explanation,visual:raw.type};
}
function explainDistractor(item,selected){
 const p=item.params||{},value=String(selected),answer=String(item.answer);
 if(value===answer)return '';
 if(item.type==='rotation'){
  const start=Number(p.start),angle=Number(p.angle),reverse=((start-angle)%360+360)%360;
  if(Number(value)===reverse)return 'Valitud nurk '+value+'° vastab pööramisele vastupäeva. Ülesanne nõuab päripäevast pööret. Liida algasendile '+start+'° juurde '+angle+'° ja taanda tulemus 360° piiresse.';
  if(Number(value)===angle)return 'Valitud '+value+'° arvestab ainult pöördenurka, kuid jätab algasendi '+start+'° lisamata. Pööra algkuju, mitte nullasendit.';
  return 'Valitud '+value+'° ei vasta algasendi '+start+'° ja päripäevase pöörde '+angle+'° summale. Liida nurgad ning taanda täisringi võrra.';
 }
 if(item.type==='reflection'){
  if(value==='same')return 'See variant jätab kujundi peegeldamata. Peegeldamisel peab iga punkt liikuma telje teisele poole sama kauguse võrra.';
  if(value==='rotation-180')return 'See variant pöörab kujundit 180°, kuid pööramine ei ole peegeldamine. Peegeldus peab toimuma märgitud telje suhtes.';
  if(value.startsWith('mirror-'))return 'Peegeldus on tehtud vale telje suhtes. Kasuta ülesandes märgitud '+p.axisAngle+'° telge, mitte valitud telge '+value.replace('mirror-','')+'°.';
 }
 if(item.type==='counting'){
  const sides=Array.isArray(p.sideCounts)?p.sideCounts.map(Number):[];
  if(sides.length){
   const omitted=sides.findIndex(n=>String(sides.reduce((a,b)=>a+b,0)-n)===value);
   if(omitted>=0)return 'Valitud koguarv '+value+' jätab ühe komponendi arvestamata. Külgede arvud on '+sides.join(' + ')+', seega tuleb kõik komponendid kokku liita.';
   if(sides.includes(Number(value)))return 'Valitud '+value+' loendab ainult ühe kujundi. Pildil on '+sides.length+' eraldi kontuuri; liida kõik külgede arvud: '+sides.join(' + ')+' = '+answer+'.';
   return 'Koguarv saadakse iga algse hulknurga külgede liitmisel. Ristumiskohad ei jaga külgi uuteks osadeks. Kontrollsumma: '+sides.join(' + ')+' = '+answer+'.';
  }
  const n=Number(answer);
  if(Number(value)===n-1)return 'Vastus on ühe võrra liiga väike: tõenäoliselt jäi üks külg või tipp vahele. Hulknurgal on külgi ja tippe võrdselt, siin '+n+'.';
  if(Number(value)===n+1)return 'Vastus on ühe võrra liiga suur: tõenäoliselt loeti mõni külg või tipp kaks korda. Siin on '+n+' külge.';
  return 'Loenda kogu kontuur üks kord algusest lõpuni. Hulknurgal on sama arv külgi ja tippe; õige koguarv on '+n+'.';
 }
 if(item.type==='composite-counting'&&p.kind==='rectangles'){
  const cells=Number(p.w)*Number(p.h);
  if(Number(value)===cells)return 'Valitud '+value+' on üksnes ühikrakkude arv ('+p.w+' × '+p.h+'). Ristkülikute leidmiseks tuleb valida kaks vertikaalset ja kaks horisontaalset piirjoont; vastus on '+answer+'.';
  return 'Ristkülik ei pea olema üks ühikrakk. Vali kaks vertikaalset ja kaks horisontaalset piirjoont; nende valikute korrutis annab '+answer+'.';
 }
 if(item.type==='matrix'){
  if(p.rule==='dual-axis'){const [angle,fill]=v.split('|').map(Number);return 'Maatriksi reas peab pöördenurk olema '+p.expectedRotation+'°, veerus täidise indeks '+p.expectedFill+'. Valitud variant '+(angle===p.expectedRotation?'täidab rea reegli':'rikub rea reegli')+' ja '+(fill===p.expectedFill?'täidab veeru reegli':'rikub veeru reegli')+'. Iga vastusevariant rikub täpselt üht kahest reeglist.';}
  const rule=p.rule,apply=(r,a,b)=>r==='union'?(a|b):r==='remove'?(a^b):(a+b)%4;
  const left=apply(rule,Number(p.a0),Number(p.c0)),right=apply(rule,Number(p.b0),Number(p.d0));
  return 'Valitud '+value+' ei vasta maatriksi reegli rakendamisele. Reegel '+rule+': vahetulemid on '+left+' ja '+right+'; puuduv lahter arvutatakse väärtuseks '+answer+'.';
 }
 if(item.type==='sequence'){
  const pattern=Array.isArray(p.pattern)?p.pattern:[];
  return 'Valitud kujund '+value+' ei jätka tsüklit '+pattern.join(' → ')+'. Jätka sama järjestust; järgmine element on '+answer+'.';
 }
 if(item.type==='analogy')return 'Valitud tulemus ei rakenda A → B teisenduste täielikku kombinatsiooni kujundile C. Reegel: '+(p.transform||'teisenduste jada')+'. Kontrolli, et ükski teisendus ei jääks vahele.';
 return 'Valitud variant '+value+' ei vasta ülesande reeglile. Etalonlahendus: '+(item.explanation||'');
}
function optionSvg(raw,value){
 if(raw.type==='reflection'){
  const v=String(value),orientation=Number(raw.params.orientation),mirror=v.match(/^mirror-(\d+)$/);
  if(v==='same')return svg(raw.params.kind,orientation);
  if(v==='rotation-180')return svg(raw.params.kind,orientation+180);
  return mirror?svg(raw.params.kind,orientation,false,false,Number(mirror[1])):'';
 }
 if(['odd-one-out','symmetry','underdetermined'].includes(raw.type))return '';
 if(raw.type==='paper-fold'){
  const [cut,coords]=String(value).split('|'),points=coords.split(';').map(p=>p.split(',').map(Number));
  return '<svg viewBox="0 0 120 120" role="img" aria-label="lahtivolditud paber"><rect x="10" y="10" width="100" height="100" fill="#fff" stroke="#1264d8" stroke-width="2"/>'+points.map(([x,y])=>cut==='hole'?'<circle cx="'+x+'" cy="'+y+'" r="5" fill="#d33"/>':cut==='square'?'<rect x="'+(x-5)+'" y="'+(y-5)+'" width="10" height="10" fill="#d33"/>':'<path d="M'+(x-5)+' '+(y+5)+' L'+x+' '+(y-5)+' L'+(x+5)+' '+(y+5)+' Z" fill="#d33"/>').join('')+'</svg>';
 }
 if(raw.type==='feature-sequence'){
  const p=raw.params,v=String(value);
  if(p.feature==='rotation')return featureSvg(p.kind,Number(v),0);
  if(p.feature==='fill')return featureSvg(p.kind,0,Number(v.split(':')[1]));
  const [angle,fill,inner]=v.split(':').map(Number);return featureSvg(p.kind,angle,fill,1,inner);
 }
 if(raw.type==='cube-net-validity'){const [a,b,c]=String(value).split('/');return '<svg viewBox="0 0 100 90" role="img" aria-label="kuubi tahud"><polygon points="50,5 88,26 50,47 12,26" fill="#dbeaff" stroke="#1264d8" stroke-width="2"/><polygon points="12,26 50,47 50,85 12,64" fill="#a9ccf5" stroke="#1264d8" stroke-width="2"/><polygon points="50,47 88,26 88,64 50,85" fill="#78a9e8" stroke="#1264d8" stroke-width="2"/><g font-size="12" font-weight="700" fill="#17243a" text-anchor="middle"><text x="50" y="29">'+a+'</text><text x="31" y="61">'+b+'</text><text x="69" y="61">'+c+'</text></g></svg>';}
 if(raw.type==='matrix'){
  const rule=raw.rule||raw.params.rule, v=Number(value), kind=raw.params.kind;
  if(rule==='dual-axis'){const [angle,fill]=String(value).split('|').map(Number);return svg(kind,angle).replace('fill="#eaf3ff"','fill="'+['#eaf3ff','#9cc5ff','#1264d8','#f0b45a'][fill%4]+'"');}
  if(rule==='union'||rule==='remove'){
   const parts=[['circle',22,22],['rect',68,22],['tri',22,68],['diamond',68,68]];
   const body=parts.map(([shape,x,y],i)=>{if(!(v&(1<<i)))return '';if(shape==='circle')return '<circle cx="'+x+'" cy="'+y+'" r="13"/>';if(shape==='rect')return '<rect x="'+(x-12)+'" y="'+(y-12)+'" width="24" height="24"/>';if(shape==='tri')return '<polygon points="'+x+','+(y-15)+' '+(x+14)+','+(y+12)+' '+(x-14)+','+(y+12)+'"/>';return '<polygon points="'+x+','+(y-15)+' '+(x+15)+','+y+' '+x+','+(y+15)+' '+(x-15)+','+y+'"/>';}).join('');
   return '<svg viewBox="0 0 100 100" role="img" aria-label="Vastusekujund"><g fill="#9cc5ff" stroke="#1264d8" stroke-width="3">'+body+'</g></svg>';
  }
  if(rule==='rotation')return svg(kind,[0,90,180,270][v%4]);
  return svg(kind).replace('fill="#eaf3ff"','fill="'+(['#eaf3ff','#9cc5ff','#1264d8','#f0b45a'][v%4])+'"');
 }
 if(raw.type==='analogy'){
  const ops=String(value).split('+'),kind=raw.params.target,angle=raw.params.targetAngle;
  const has=op=>ops.includes(op);
  let mark=svg(kind,(angle+(has('rotate-90')?90:0))%360,has('mirror-v'),has('mirror-h'));
  if(has('fill-dark'))mark=mark.replace('fill="#eaf3ff"','fill="#1264d8"');
  return mark;
 }
 if(raw.type==='rotation')return svg(raw.params.kind,Number(value));
 if(raw.type==='reflection'){
  if(value==='same')return svg(raw.params.kind,raw.params.orientation);
  if(value==='rotation-180')return svg(raw.params.kind,(raw.params.orientation+180)%360);
  if(value==='vertical-mirror')return svg(raw.params.kind,raw.params.orientation,true,false);
  if(value==='horizontal-mirror')return svg(raw.params.kind,raw.params.orientation,false,true);
  if(String(value).startsWith('mirror-'))return svg(raw.params.kind,raw.params.orientation,false,false,Number(String(value).slice(7)));
  return svg(raw.params.kind,raw.params.orientation);
 }
 if(raw.type==='sequence'||raw.type==='odd-one-out')return svg(value);
 return '';
}
function make(type,level){const all=candidates(type,level);if(!all.length)throw new Error('EMPTY_PARAMETER_SPACE');return makeItem(pick(all));}
function difficultyFeatures(item){
 const p=item.params||{},nums=[];
 const walk=(v,k='')=>{if(typeof v==='number'&&Number.isFinite(v)&&!/(?:level|ask|phr|phase|index|variant|seed|shapeIndex|orientationStep)/i.test(k))nums.push(Math.abs(v));else if(Array.isArray(v))v.forEach(x=>walk(x,k));else if(v&&typeof v==='object')Object.entries(v).forEach(([key,value])=>walk(value,key));};
 walk(p);
 const magnitude=nums.length?nums.reduce((s,n)=>s+Math.log1p(n),0)/nums.length:0;
 const answer=Number(item.answer),choices=(item.choices||[]).map(Number).filter(Number.isFinite);
 const gaps=choices.filter(v=>Number.isFinite(answer)&&v!==answer).map(v=>Math.abs(v-answer)/(1+Math.abs(answer)));
 const proximity=gaps.length?1/(1+Math.min(...gaps)):0.5;
 const steps=Math.max(1,Number(p.steps)||0,Array.isArray(p.chain)?p.chain.length:0,Array.isArray(p.pattern)?Math.max(1,p.pattern.length-1):0,Array.isArray(p.components)?p.components.length:0);
 return {magnitude,proximity,steps,raw:0.35*magnitude+0.35*proximity+0.30*steps};
}
const DIFFICULTY_RANK_CACHE=new WeakMap();
function difficultyRanks(pool){
 if(DIFFICULTY_RANK_CACHE.has(pool))return DIFFICULTY_RANK_CACHE.get(pool);
 const rows=pool.map((item,index)=>({item,index,features:difficultyFeatures(item)}));
 const groups=new Map();
 rows.forEach(row=>{const level=Number(row.item.level||row.item.params?.level||1);if(!groups.has(level))groups.set(level,[]);groups.get(level).push(row);});
 for(const [level,group] of groups){
  let lo=Infinity,hi=-Infinity;for(const row of group){if(row.features.raw<lo)lo=row.features.raw;if(row.features.raw>hi)hi=row.features.raw;}
  group.forEach(x=>{x.localScore=hi===lo?50:Math.round((x.features.raw-lo)/(hi-lo)*100);x.score=Math.round(((Math.max(1,Math.min(3,level))-1)*100+x.localScore)/3);});
 }
 rows.sort((a,b)=>a.score-b.score||a.index-b.index);
 DIFFICULTY_RANK_CACHE.set(pool,rows);
 return rows;
}
function generate(data,{type=null,level=1,mixed=false}={}){
 const journal=data.generatorJournal||(data.generatorJournal=[]);
 const used=new Set([...journal.flatMap(x=>[x.hash,x.paramHash,x.semanticHash].filter(Boolean)),...(data.diagnosticReservedHashes||[])]);
 const poolKey=(mixed?'mixed':type||'sequence')+':'+level;let pool=POOL_CACHE.get(poolKey);
 if(!pool){pool=[];const types=mixed?TYPES:[type||'sequence'];for(const t of types)for(const lv of (level===0?LEVELS:[level])){const generated=candidates(t,lv);for(const candidate of generated)pool.push(candidate);}POOL_CACHE.set(poolKey,pool);}
 if(type&&data.generatorConceptErrors&&data.generatorConceptErrors[type]&&data.generatorConceptErrors[type].pending&&data.generatorConceptErrors[type].pending.length){const target=data.generatorConceptErrors[type].pending[0].expectedRule;const focused=pool.filter(x=>(x.rule||x.params.rule||x.params.transform)===target);if(focused.length)pool=focused;}
 const hashes=x=>{let h=TASK_HASH_CACHE.get(x);if(!h){h={paramHash:hash(canonical(x.params)),semanticHash:hash(canonical({question:x.question,answer:String(x.answer),choices:x.choices.map(String).sort()}))};TASK_HASH_CACHE.set(x,h);}return h;};
 const available=shuffle(pool.filter(x=>{const h=hashes(x);return !used.has(h.paramHash)&&!used.has(h.semanticHash);}));
 let difficultyOrder=DIFFICULTY_CACHE.get(pool);if(!difficultyOrder){difficultyOrder=difficultyRanks(pool);DIFFICULTY_CACHE.set(pool,difficultyOrder);}const rankByItem=new Map(difficultyOrder.map((row,index)=>[row.item,index]));available.sort((a,b)=>rankByItem.get(a)-rankByItem.get(b));
 if(!available.length)throw new Error('PARAMETER_SPACE_EXHAUSTED');
 const raw=available[0],item=makeItem(raw),{paramHash,semanticHash}=hashes(raw),h=semanticHash;
 const state=data.generatorPositionState||(data.generatorPositionState={bag:[],counts:[0,0,0,0]});
 if(!Array.isArray(state.bag))state.bag=[];
 if(!state.bag.length)state.bag=shuffle([0,1,2,3]);
 const pos=state.bag.pop();
 const correct=item.options.find(o=>o.value===item.answer);
 const others=shuffle(item.options.filter(o=>o.value!==item.answer));
 const options=[...others];options.splice(pos,0,correct);state.counts[pos]=(state.counts[pos]||0)+1;
 const id='m03-'+h+'-'+(journal.length+1),issuedAt=new Date().toISOString();
 journal.push({hash:h,paramHash,semanticHash,type:raw.type,level:raw.level,params:raw.params,id,issuedAt});
 const difficulty=difficultyOrder.findIndex(row=>row.item===raw);
 return {...item,id,hash:h,semanticHash,paramHash,correctPosition:pos,options,issuedAt,difficulty:{score:difficultyOrder[difficulty]?.score??50,rank:difficulty+1,total:pool.length}};
}
function capacity(type,level){const list=candidates(type,level);return {type,level,raw:list.length,unique:new Set(list.map(x=>hash(canonical(x.params)))).size};}
const providerApi={TYPES,LEVELS,generate,make,hash,svg,capacity,candidates,makeItem,explainDistractor,difficultyFeatures,difficultyRanks};
if(typeof module==='object'&&module.exports)module.exports=providerApi;
if(typeof globalThis!=='undefined')globalThis.M03Generator=providerApi;
})();