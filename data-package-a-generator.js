/* Wave 3 — Data package A: parametric chart/data literacy families. */
(function(){
'use strict';
const TYPES=['truncated-axis','dual-axis','percent-point','scale-claim'];
const LEVELS=[1,2,3],CACHE=new Map();
const fmt=(n,d=1)=>Number(n.toFixed(d)).toString().replace('.',',');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const svgWrap=(inner,desc)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 250" role="img" aria-label="'+esc(desc)+'" style="width:100%;max-width:640px;height:auto;background:#fff;border:1px solid #dce6f2;border-radius:12px">'+inner+'</svg>';
const text=(x,y,s,size=13,anchor='middle',fill='#24364b')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="'+anchor+'" fill="'+fill+'" font-family="Arial,sans-serif">'+esc(s)+'</text>';
const line=(x1,y1,x2,y2,stroke='#9aa9bb',width=1)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+stroke+'" stroke-width="'+width+'"/>';
const rect=(x,y,w,h,fill='#4f83cc')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="3" fill="'+fill+'"/>';
const make=(type,level,params,question,answer,choices,explanation,visual)=>({type,level,params,question:visual+'<p>'+question+'</p>',answer:String(answer),choices:choices.map(String),explanation,visual:'svg'});
function candidates(type,level){
 const key=type+':'+level;if(CACHE.has(key))return CACHE.get(key);
 if(!TYPES.includes(type)||!LEVELS.includes(level))throw new Error('UNKNOWN_DATA_FAMILY:'+type+':'+level);
 const out=[];
 const aStart=10+(level-1)*25;
 for(let a=aStart;a<aStart+20;a++)for(let b=1;b<=16;b++)for(let c=1;c<=16;c++){
  const p={a,b,c,level};
  if(type==='truncated-axis'){
   const base=a*10+b*2,delta=c*2,axisMin=Math.max(0,Math.floor(base/10)*10-30-level*5),after=base+delta;
   const real=100*delta/base,apparent=100*delta/(base-axisMin);
   const answer=fmt(real,1),wrong=[fmt(apparent,1),fmt(delta,1),fmt(100*delta/after,1)];
   if(new Set([answer,...wrong]).size!==4)continue;
   const y0=205,top=35,scale=(y0-top)/(after-axisMin),h1=(base-axisMin)*scale,h2=(after-axisMin)*scale;
   const visual=svgWrap(text(320,22,'Väärtused (ühikut)',13)+line(75,y0,565,y0)+line(75,35,75,y0)+rect(190,y0-h1,90,h1,'#6b9bd2')+rect(365,y0-h2,90,h2,'#e28b52')+text(235,y0-h1-8,String(base))+text(410,y0-h2-8,String(after))+text(235,228,'Enne')+text(410,228,'Pärast')+text(45,y0,' '+axisMin,11,'end')+text(45,top,String(after),11,'end')+text(320,246,'y-telg algab väärtusest '+axisMin,11),'Otsast kärbitud teljega tulpdiagramm; enne '+base+', pärast '+after+', telje algus '+axisMin);
   out.push(make(type,level,{...p,base,delta,axisMin,after,truePercent:real,apparentPercent:apparent},'Reklaam väidab, et kasv oli umbes '+fmt(apparent,1)+'%. Kui suur oli väärtuse tegelik suhteline kasv protsentides? Ära kasuta visuaalselt paisutatud tulba kõrgust.',answer,wrong,'Tegelik suhteline kasv = (pärast − enne) ÷ enne × 100 = '+delta+' ÷ '+base+' × 100 = '+answer+'%. Kärbitud telg muudab visuaalset muljet, mitte arvulist kasvu.',visual));
  } else if(type==='dual-axis'){
   const left=a*8+b*3,right=c*17+b*2,leftValue=left+5,rightValue=right+8,leftMax=leftValue*4/3,rightMax=rightValue*2;
   const leftEquivalent=fmt(rightValue*leftMax/rightMax,0),wrong=[String(leftValue),leftEquivalent,String(rightValue+leftValue)];
   const answer=String(rightValue);if(new Set([answer,...wrong]).size!==4)continue;
   const yL=190-125*(leftValue/leftMax),yR=190-125*(rightValue/rightMax),leftMid=(190+yL)/2,rightMid=(190+yR)/2;
   const visual=svgWrap(line(75,190,565,190)+line(75,65,75,190)+line(565,65,565,190)+line(75,yL,565,yL,'#d7e0eb',1)+line(565,yR,75,yR,'#f0d7c6',1)+'<polyline points="150,'+(190-125*((leftValue*0.55)/leftMax))+' 320,'+(190-125*((leftValue*0.78)/leftMax))+' 490,'+yL+'" fill="none" stroke="#3678c8" stroke-width="3"/><polyline points="150,'+(190-125*((rightValue*0.45)/rightMax))+' 320,'+(190-125*((rightValue*0.72)/rightMax))+' 490,'+yR+'" fill="none" stroke="#e17b39" stroke-width="3"/>'+text(75,28,'Vasak telg · ühik A',12,'start','#3678c8')+text(565,28,'Parem telg · ühik B',12,'end','#e17b39')+text(55,194,'0',10,'end','#3678c8')+text(55,yL+4,String(leftValue),11,'end','#3678c8')+text(55,69,fmt(leftMax,0),10,'end','#3678c8')+text(585,194,'0',10,'start','#e17b39')+text(585,yR+4,String(rightValue),11,'start','#e17b39')+text(585,69,fmt(rightMax,0),10,'start','#e17b39')+text(320,225,'Aeg →',12),'Kahe teljega joondiagramm: sinine sari vasakul skaalal, oranž sari paremal skaalal; mõlemal teljel on null, vahejaotus ja maksimum');
   out.push(make(type,level,{...p,leftValue,rightValue,leftMax,rightMax,leftAxisMistake:leftEquivalent},'Milline on oranži andmesarja väärtus viimasel ajahetkel? Loe seda parempoolselt teljelt, mitte vasakult.',answer,wrong,'Oranž sari tuleb lugeda parempoolselt teljelt (ühik B). Viimase punkti horisontaalne jaotus märgib '+rightValue+'. Vasaku telje vastav näit oleks teine väärtus.',visual));
  } else if(type==='percent-point'){
   const start=a/2,change=b/2,after=start+change,sampleSize=(10+c)*200,startCount=sampleSize*start/100,endCount=sampleSize*after/100,relative=100*change/start;
   const display=n=>Number(n).toFixed(1).replace('.',',');
   if(after>99)continue;
   const answer=display(change)+' protsendipunkti',wrong=[display(relative)+'%',display(change)+'%',display(after)+' protsendipunkti'];
   if(new Set([answer,...wrong]).size!==4)continue;
   const visual=svgWrap(line(90,190,550,190)+rect(170,190-start*1.35,100,start*1.35,'#6b9bd2')+rect(370,190-after*1.35,100,after*1.35,'#e28b52')+text(220,190-start*1.35-8,display(start)+'%')+text(420,190-after*1.35-8,display(after)+'%')+text(220,215,'Algne: '+startCount+' / '+sampleSize)+text(420,215,'Uus: '+endCount+' / '+sampleSize)+text(320,30,'Osakaalu muutus',15)+text(320,245,'Valimi suurus: '+sampleSize,11)+text(320,245,'Skaala: 0–100%',11),'Osakaal muutus '+start+' protsendilt '+after+' protsendile');
   out.push(make(type,level,{...p,startShare:start,changePoints:change,endShare:after,sampleSize,startCount,endCount,relativePercent:relative},'Osakaal muutus '+display(start)+'%-lt '+display(after)+'%-le. Mitu protsendipunkti osakaal suurenes?',answer,wrong,'Protsendipunktide arv on kahe osakaalu vahe: '+display(after)+' − '+display(start)+' = '+display(change)+'. Suhteline protsentuaalne kasv oleks '+display(relative)+'%, mis on teine mõõt.',visual));
  } else if(type==='scale-claim'){
   const count=a*3+b*2,otherCount=c*4,missing=c%3===0,unclassified=missing?null:10,total=missing?null:count+otherCount+unclassified,moreThanHalf=missing?false:count*2>total;
   const answer=missing?'Andmeid ei piisa':moreThanHalf?'Jah':'Ei';
   const choices=['Jah','Ei','Andmeid ei piisa','Väide on alati tõene'];
   const visual=svgWrap('<rect x="95" y="55" width="450" height="135" rx="8" fill="#f7f9fc" stroke="#9eafc2"/>'+text(320,82,'Tabel: kategooria A ja koguarv',15)+line(95,95,545,95)+text(220,125,'Kategooria A',13)+text(420,125,String(count),14,'middle','#24364b')+text(220,150,'Muu kategooria',13)+text(420,150,String(otherCount),14,'middle','#24364b')+text(220,170,'Liigitamata',13)+text(420,170,missing?'—':String(unclassified),14,'middle','#24364b')+text(220,190,'Kõik vastused',13)+text(420,190,missing?'—':String(total),14,'middle','#24364b')+text(320,220,missing?'Liigitamata vastuste arv teadmata':'Kõik kategooriad on arvestatud',12),'Tabel kategooria A arvuga '+count+(missing?' ja puuduva koguarvuga':', koguarv '+total));
   out.push(make(type,level,{...p,count,otherCount,unclassified,total,missing,moreThanHalf,claim:'Kategooria A moodustab üle poole kõigist vastustest.'},'Hinda väidet: „Kategooria A moodustab üle poole kõigist vastustest.”',answer,choices.filter(x=>x!==answer).slice(0,3),'Üle poole kontrollimiseks võrdle kategooria A arvu poole koguarvuga. '+(missing?'Koguarv puudub, seega ei saa väidet kontrollida.':count+' / '+total+' '+(moreThanHalf?'>':'<')+' 1/2, seega vastus on „'+answer+'”.'),visual));
  }
 }
 const unique=new Map();for(const item of out){const sig=JSON.stringify([type,item.params,String(item.answer),item.choices.slice().sort()]);if(!unique.has(sig))unique.set(sig,item);}
 const pool=[...unique.values()].slice(0,1500);
 CACHE.set(key,pool);return pool;
}
function difficultyFeatures(item){const p=item.params||{},nums=[p.a,p.b,p.c,p.base,p.after,p.leftValue,p.rightValue,p.sampleSize,p.count,p.otherCount].map(Number).filter(Number.isFinite).map(Math.abs);const magnitude=nums.length?nums.reduce((s,n)=>s+Math.log1p(n),0)/nums.length:0;const parse=v=>{const m=String(v??'').replace(',','.').match(/-?\d+(?:\.\d+)?/);return m?Number(m[0]):NaN;};const answer=parse(item.answer),distractors=(item.choices||[]).map(parse).filter(Number.isFinite);const gaps=distractors.filter(v=>Number.isFinite(answer)&&v!==answer).map(v=>Math.abs(v-answer)/(1+Math.abs(answer)));const proximity=gaps.length?1/(1+Math.min(...gaps)):0.5;const steps=item.type==='scale-claim'?(p.missing?3:2):item.type==='truncated-axis'||item.type==='dual-axis'||item.type==='percent-point'?2:1;return {magnitude,proximity,steps,raw:0.35*magnitude+0.35*proximity+0.30*steps};}
const RANK_CACHE=new WeakMap();
function difficultyRanks(pool){if(RANK_CACHE.has(pool))return RANK_CACHE.get(pool);const sorted=pool.map((item,index)=>({item,index,raw:difficultyFeatures(item).raw})).sort((a,b)=>a.raw-b.raw);const ranked=sorted.map((x,i)=>({...x,rank:i+1,score:pool.length<2?50:Math.round(i*100/(pool.length-1))}));RANK_CACHE.set(pool,ranked);return ranked;}
function makeItem(raw){return {question:raw.question,answer:raw.answer,options:[raw.answer,...raw.choices].map(value=>({value,label:value}))};}
function hash(value){let h=2166136261;const s=typeof value==='string'?value:JSON.stringify(value);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return(h>>>0).toString(16).padStart(8,'0');}
function generate(data,{type,level=1,random=Math.random}={}){
 const actualLevel=level===0?1+Math.floor(random()*3):level,pool=candidates(type,actualLevel);
 if(!pool.length)throw new Error('EMPTY_PARAMETER_SPACE:'+type+':'+actualLevel);
 const journal=data.wave3DataJournal||(data.wave3DataJournal=[]),used=new Set(journal.filter(x=>x.type===type&&x.level===actualLevel).map(x=>x.semanticHash));
 const semantic=item=>hash([type,item.params,String(item.answer),item.choices.slice().sort()]);
 const available=pool.filter(item=>!used.has(semantic(item)));if(!available.length)throw new Error('PARAMETER_SPACE_EXHAUSTED:'+type);
 const ranked=difficultyRanks(pool),rank=new Map(ranked.map((x,i)=>[x.item,i]));available.sort((a,b)=>rank.get(a)-rank.get(b));
 const raw=available[0],semanticHash=semantic(raw),parameterHash=hash([type,raw.params]);
 const opts=[raw.answer,...raw.choices],pos=Math.floor(random()*4),other=opts.filter(x=>x!==raw.answer);other.splice(pos,0,raw.answer);
 journal.push({type,level:actualLevel,semanticHash,parameterHash});
 const row=ranked.find(x=>x.item===raw);
 return {...raw,id:'w3-'+semanticHash+'-'+journal.length,hash:parameterHash,paramHash:parameterHash,semanticHash,correctPosition:pos,options:other.map(value=>({value,label:value})),skill:type,difficulty:{score:row?.score??50,rank:row?.rank??1,total:pool.length}};
}
const api={TYPES,LEVELS,candidates,generate,hash,makeItem,difficultyFeatures,difficultyRanks,capacity:(type,level)=>({type,level,raw:candidates(type,level).length,unique:new Set(candidates(type,level).map(x=>hash([type,x.params,x.answer,x.choices.slice().sort()]))).size})};
if(typeof module==='object'&&module.exports)module.exports=api;
if(typeof globalThis!=='undefined')globalThis.TUDataPackageA=api;
})();