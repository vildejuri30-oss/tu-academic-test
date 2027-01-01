/* TÜ Academic Test — curriculum generator wave 1
 * Parametric templates only. No stored question bank.
 * Domains: percentages, ratios, motion, work, numeric sequences.
 */
(() => {
'use strict';
const rand=n=>Math.floor(Math.random()*n);
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=rand(i+1);[b[i],b[j]]=[b[j],b[i]];}return b;};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const frac=(n,d=1)=>{const g=gcd(n,d)||1;n/=g;d/=g;return d===1?String(n):n+'/'+d;};
const fmt=n=>Number.isInteger(n)?String(n):String(Number(n.toFixed(2)));
const Q={
 percent:['Kui suur on {p}% arvust {n}?','Leia {p}% suurusest {n}.','Arvuta {n} põhjal {p} protsenti.'],
 reverse:['{p}% arvust on {v}. Leia algväärtus.','Milline arv on tervik, kui {p}% sellest võrdub {v}-ga?','Leia arv, mille {p}% on {v}.'],
 change:['Hind oli {n} eurot ja muutus {p}%. Leia uus hind.','Arv muutus {p}%. Milline on uus väärtus, kui algväärtus oli {n}?','Leia väärtus pärast {p}% muutust, kui algväärtus on {n}.'],
 sequential:['Hinda {n} eurot suurendatakse {p}% ja seejärel vähendatakse {q}%. Leia lõpphind.','Algväärtusele {n} rakendatakse järjest muutusi +{p}% ja −{q}%. Mis on tulemus?','Algväärtust {n} muudetakse järjest +{p}% ja −{q}%. Leia lõppväärtus.'],
 ratio:['Jaga {n} suurune summa suhtes {a}:{b}. Kui suur on esimene osa?','Summa {n} jagatakse osadeks suhtes {a}:{b}. Leia esimene osa.','Leia esimene osa, kui kogus {n} jaotatakse suhtes {a}:{b}.'],
 scale:['Kaardil on vahemaa {d} cm. Mõõtkava on 1:{s}. Leia tegelik vahemaa meetrites.','Joonise mõõtkava on 1:{s}; joonisel mõõdeti {d} cm. Kui pikk on tegelik vahemaa meetrites?','Kui pikk on tegelikkuses {d} cm pikkune lõik mõõtkaval 1:{s}?'],
 motion:['Kaks liikujat alustavad samal ajal teineteisele vastu. Nende kiirused on {a} ja {b} km/h. Kui kaugel nad on {t} tunni pärast, kui algvahemaa on {d} km?','Algvahemaa on {d} km. Kiirused on {a} ja {b} km/h. Leia vahemaa pärast {t} tundi.','Leia kahe vastassuunas teineteisele liikuva objekti kohtumiseni kuluv aeg, kui vahemaa on {d} km ja kiirused {a} ning {b} km/h.'],
 average:['Sõiduk läbis esimese võrdse pikkusega poole teest kiirusega {a} km/h ja teise poole kiirusega {b} km/h. Leia keskmine kiirus.','Kahe võrdse teelõigu kiirused olid {a} ja {b} km/h. Leia kogu teekonna keskmine kiirus.','Leia keskmine kiirus kogu teel, kui võrdse pikkusega osad läbiti kiirustega {a} ja {b} km/h.'],
 work:['Töötaja A teeb töö {a} tunniga ja B {b} tunniga. Kui suure osa tööst teevad nad ühe tunniga koos?','A lõpetab töö {a} tunniga, B {b} tunniga. Leia nende ühine tunnitöö.','Millise osa tööst teevad A ja B ühe tunniga, kui kogu töö eraldi kestaks vastavalt {a} ja {b} tundi?'],
 sequence:['Leia arvjada järgmine liige: {seq}, …','Milline arv jätkab jada {seq}, …?','Täienda arvjada: {seq}, …']
};
const numericValue=v=>{const s=String(v);if(s.includes('/')){const [n,d]=s.split('/').map(Number);return n/d;}return Number(s);};
const make=(type,level,params,question,answer,wrong,explanation)=>{
 const a=String(answer),out=[...new Set(wrong.map(String).filter(x=>x!==a))];
 const n=Number(params.n),p=Number(params.p),q=Number(params.q),sign=Number(params.sign)||1;
 const derived=()=>{
  if(type==='percent')return [fmt(n*p),fmt(n*(100-p)/100),fmt(n*(p+5)/100),fmt(n+p),fmt(n*p/1000)];
  if(type==='percent-change')return [fmt(n*(1-sign*p/100)),fmt(n*(1+sign*2*p/100)),fmt(n),fmt(n+sign*p),fmt(n*(1+sign*p/10000))];
  if(type==='sequential-percent'){
   if(params.kind==='two-increases')return [fmt(n*(1+(p+q)/100)),fmt(n*(1+p/100)),fmt(n)];
   if(params.kind==='increase-decrease')return [fmt(n*(1+(p-q)/100)),fmt(n*(1+p/100)),fmt(n*(1-q/100))];
   if(params.kind==='equivalent-rate')return p===q?[fmt(0),fmt(p),fmt(p+q)]:[fmt(p-q),fmt(q-p),fmt(p+q)];
   return [fmt(n),fmt(n*(1+(p-q)/100)),fmt(n*(1+(p+q)/100))];
  }
  if(type==='ratio')return [fmt(params.n*params.b/(params.a+params.b)),fmt(params.n/(params.a+params.b)),fmt(params.n*params.a/params.b),fmt(params.n*params.a/(params.a+params.b+1))];
  if(type==='average-speed')return [fmt((params.a+params.b)/2),fmt(Math.min(params.a,params.b)),fmt(Math.max(params.a,params.b)),fmt(params.a*params.b/(params.a+params.b)),fmt(2*params.a*params.b/(params.a+params.b+1))];
  if(type==='mixture')return [fmt((params.ca+params.cb)/2),fmt(params.ca),fmt(params.cb),fmt((params.va*params.cb+params.vb*params.ca)/(params.va+params.vb)),fmt(params.ca+(params.cb-params.ca)/3)];
  if(type==='motion'){
   const {mode,a,b,t,d}=params;
   if(mode==='meeting')return [fmt(d+(a+b)*t),fmt(d-(a-b)*t),fmt(d),fmt(Math.abs(d-(a+b)*t)),fmt(d+(a-b)*t),fmt(d-t*a),fmt(d-t*b)];
   if(mode==='catch-up')return [fmt(d+(a-b)*t),fmt(d-(a+b)*t),fmt(d),fmt(Math.abs(d-(a-b)*t)),fmt(d+(a+b)*t),fmt(d-t*a),fmt(d-t*b)];
   if(mode==='river-down')return [fmt(d/(a-b)),fmt(d/a+b),fmt(d/(a+b)*2),fmt(d/a),fmt(d/(a+b/2)),fmt(d/(a-b/2)),fmt(d/(a+b)*1.5)];
   if(mode==='river-up')return [fmt(d/(a+b)),fmt(d/a-b),fmt(d/(a-b)*2),fmt(d/a),fmt(d/(a-b/2)),fmt(d/(a+b/2)),fmt(d/(a-b)*1.5)];
  }
  return [];
 };
 for(const candidate of derived().map(String)){if(out.length>=3)break;if(Number.isFinite(Number(candidate))&&candidate!==a&&!out.includes(candidate))out.push(candidate);}
 // Other families retain the legacy fallback until their own error-model audit.
 if(!['percent','percent-change','sequential-percent','ratio','average-speed','mixture','motion'].includes(type)){
  let step=1;while(out.length<3&&step<20){const v=numericValue(a),candidate=Number.isFinite(v)?fmt(Math.max(0,v+(step%2?1:-1)*Math.ceil(step/2))):'Variant '+step;if(candidate!==a&&!out.includes(candidate))out.push(candidate);step++;}
 }
 return {type,level,params,question,answer:a,choices:out.slice(0,3),explanation};
};
const CANDIDATE_CACHE=new Map(),HASH_CACHE=new WeakMap();
function candidates(type,level){
 const cacheKey=type+':'+level;if(CANDIDATE_CACHE.has(cacheKey))return CANDIDATE_CACHE.get(cacheKey);
 const out=[]; const push=(p,q,a,w,e)=>out.push(make(type,level,p,q,a,w,e));
 if(type==='percent'){
  const ns=level===1?Array.from({length:40},(_,i)=>100+i*10):level===2?Array.from({length:40},(_,i)=>600+i*10):Array.from({length:40},(_,i)=>1100+i*10);
  const ps=level===1?Array.from({length:40},(_,i)=>5+i):level===2?Array.from({length:40},(_,i)=>20+i):Array.from({length:40},(_,i)=>40+i);
  for(let n of ns)for(let p of ps)for(let phr=0;phr<3;phr++){const ans=n*p/100;push({n,p,phr},Q.percent[phr].replace('{n}',n).replace('{p}',p),fmt(ans),[fmt(n*(p+5)/100),fmt(n*(100-p)/100),fmt(n+p)],'Protsendi leidmiseks korruta arv protsendimääraga ja jaga sajaga.');}
 } else if(type==='reverse-percent'){
  if(level===1){for(const base of Array.from({length:40},(_,i)=>100+i*10))for(const p of Array.from({length:20},(_,i)=>5+i*2))for(let phr=0;phr<3;phr++){const part=base*p/100;push({kind:'part-of-whole',base,p,part,phr},Q.reverse[phr].replaceAll('{p}',p).replaceAll('{v}',fmt(part)),base,[fmt(part*100/(p+10)),fmt(part*100/(100-p)),fmt(part)],'Leia tervik: teadaolev osa tuleb jagada protsendimäära kümnendmurruga '+p+'/100.');}}
  else if(level===2){for(const original of Array.from({length:40},(_,i)=>600+i*10))for(const p of Array.from({length:20},(_,i)=>10+i*2))for(const sign of [-1,1])for(let phr=0;phr<3;phr++){const factor=1+sign*p/100,final=original*factor;const question=sign>0?['Pärast '+p+'% hinnatõusu on hind '+fmt(final)+' eurot. Leia hind enne tõusu.','Väärtus suurenes '+p+'% ja on nüüd '+fmt(final)+'. Leia algväärtus.','Uus väärtus pärast '+p+'% kasvu on '+fmt(final)+'. Kui suur oli algne väärtus?'][phr]:['Pärast '+p+'% allahindlust maksab ese '+fmt(final)+' eurot. Leia hind enne allahindlust.','Hinda vähendati '+p+'% ja tulemuseks saadi '+fmt(final)+'. Leia algväärtus.','Allahindluse järel on hind '+fmt(final)+'. Kui suur oli hind enne '+p+'% vähendamist?'][phr];push({kind:'single-change-reverse',original,p,sign,final,phr},question,fmt(original),[fmt(final/(1-sign*p/100)),fmt(final*factor),fmt(final)],'Pärast muutust: lõppväärtus = algväärtus × '+fmt(factor)+'. Seega algväärtus = '+fmt(final)+' ÷ '+fmt(factor)+'.');}}
  else{for(const original of Array.from({length:40},(_,i)=>1100+i*10))for(const p of Array.from({length:20},(_,i)=>10+i*2))for(const q of Array.from({length:20},(_,i)=>10+i*2))for(let phr=0;phr<3;phr++){if(p===q)continue;const factor=(1+p/100)*(1-q/100),final=original*factor;const question=['Hinda tõsteti '+p+'% ja seejärel langetati '+q+'%. Lõpphind on '+fmt(final)+' eurot. Leia algne hind.','Pärast järjestikust '+p+'% kasvu ja '+q+'% langust on väärtus '+fmt(final)+'. Leia algväärtus.','Väärtus muutus esmalt +'+p+'% ja seejärel −'+q+'%. Tulemuseks on '+fmt(final)+'. Milline oli algväärtus?'][phr];push({kind:'sequential-reverse',original,p,q,final,phr},question,fmt(original),[fmt(final/(1+(p-q)/100)),fmt(final/(1+p/100)),fmt(final)],'Taasta algväärtus kahe järjestikuse teguriga: algväärtus = lõppväärtus ÷ (1+'+p+'/100) ÷ (1−'+q+'/100).');}}
 } else if(type==='percent-change'){
  if(level===1){
   for(const n of Array.from({length:40},(_,i)=>100+i*10))for(const p of Array.from({length:20},(_,i)=>5+i*2))for(const sign of [1,-1])for(let phr=0;phr<3;phr++){
    const delta=n*p/100,verb=sign>0?'suurenes':'vähenes',question=['Arv '+n+' '+verb+' '+p+'%. Kui suur oli muutuse absoluutne suurus?','Väärtus '+n+' muutus '+(sign>0?'üles':'alla')+' '+p+'%. Leia muutuse suurus ühikutes.','Kui palju muutus '+n+'-ühikuline väärtus '+p+'% võrra?'][phr];
    push({kind:'change-amount',n,p,sign,phr},question,fmt(delta),[fmt(n*(1+sign*p/100)),fmt(n*p/1000),fmt(n)],'Muutuse suurus = algväärtus × protsendimäär = '+n+' × '+p+'/100.');
   }
  } else if(level===2){
   for(const n of Array.from({length:40},(_,i)=>100+i*10))for(const p of Array.from({length:20},(_,i)=>5+i*2))for(const sign of [1,-1])for(let phr=0;phr<3;phr++){
    const result=n*(1+sign*p/100),question=Q.change[phr].replace('{n}',n).replace('{p}',(sign>0?'+':'−')+p);
    push({kind:'new-value',n,p,sign,phr},question,fmt(result),[fmt(n*(1-sign*p/100)),fmt(n*(1+sign*2*p/100)),fmt(n)],'Lõppväärtus = algväärtus × (1 '+(sign>0?'+':'−')+' '+p+'/100) = '+n+' × '+fmt(1+sign*p/100)+'.');
   }
  } else {
   for(const n of Array.from({length:40},(_,i)=>100+i*10))for(const p of Array.from({length:20},(_,i)=>5+i*2))for(const sign of [1,-1])for(let phr=0;phr<3;phr++){
    const result=n*(1+sign*p/100),direction=sign>0?'suurenes':'vähenes',question=['Väärtus muutus '+n+'-lt '+fmt(result)+'-le. Mitu protsenti see '+direction+'?','Algväärtus oli '+n+' ja uus väärtus '+fmt(result)+'. Leia '+direction+'u protsendimäär.','Väärtus '+n+' muutus väärtuseks '+fmt(result)+'. Kui suur oli suhteline '+direction+'?'][phr];
    push({kind:'recover-rate',n,p,sign,phr,result},question,String(p),[fmt(p*2),fmt(p/2),fmt(p*100/(100+sign*p))],'Protsendimäär = muutuse suurus ÷ algväärtus × 100 = ('+fmt(Math.abs(result-n))+' ÷ '+n+') × 100.');
   }
  }
 } else if(type==='sequential-percent'){
  const bases=Array.from({length:60},(_,i)=>100+i*20);
  if(level===1){
   for(const n of bases)for(const p of [5,10,20,25])for(const q of [5,10,20,25])for(let phr=0;phr<3;phr++){
    const first=n*(1+p/100),result=first*(1+q/100);
    const question=['Väärtust '+n+' suurendati esmalt '+p+'% ja seejärel veel '+q+'%. Leia lõppväärtus.','Hind '+n+' eurot tõusis '+p+'% ning pärast seda veel '+q+'%. Kui suur on uus hind?','Summa '+n+' kasvas järjest '+p+'% ja '+q+'%. Arvuta lõplik summa.'][phr];
    push({kind:'two-increases',n,p,q,phr},question,fmt(result),[fmt(n*(1+(p+q)/100)),fmt(n*(1+p/100)),fmt(n*(1+q/100))],'Esimene tulemus = '+n+' × '+fmt(1+p/100)+' = '+fmt(first)+'. Teine tõus rakendub sellele summale: '+fmt(first)+' × '+fmt(1+q/100)+' = '+fmt(result)+'.');
   }
  } else if(level===2){
   for(const n of bases)for(const p of [5,10,20,25,30,40])for(const q of [5,10,20,25,30,40])for(let phr=0;phr<3;phr++){
    const first=n*(1+p/100),result=first*(1-q/100);
    const question=['Väärtus '+n+' suurenes '+p+'% ja seejärel vähenes saadud väärtus '+q+'%. Leia lõppväärtus.','Hind '+n+' eurot tõusis '+p+'%, seejärel tehti uuest hinnast '+q+'% allahindlus. Mis on lõpphind?','Summa '+n+' kasvas esmalt '+p+'% ja langes seejärel '+q+'%. Arvuta lõplik summa.'][phr];
    push({kind:'increase-decrease',n,p,q,phr},question,fmt(result),[fmt(n*(1+(p-q)/100)),fmt(n*(1+p/100)),fmt(n*(1-q/100))],'Pärast tõusu: '+n+' × '+fmt(1+p/100)+' = '+fmt(first)+'. Allahindlus rakendub uuele väärtusele: '+fmt(first)+' × '+fmt(1-q/100)+' = '+fmt(result)+'.');
   }
  } else {
   for(const n of bases)for(const p of [5,10,20,25,30,40])for(const q of [5,10,20,25,30,40])for(let phr=0;phr<3;phr++){
    const result=n*(1+p/100)*(1-q/100),rate=(result/n-1)*100;
    const question=['Väärtust suurendati '+p+'% ja seejärel vähendati '+q+'%. Millise ühe protsendimuutusega oleks sama algväärtuse '+n+' korral saadud sama lõpptulemus?','Hind '+n+' eurot tõusis '+p+'% ja langes seejärel '+q+'%. Leia sellele kahele muutusele vastav üksik netomuutus protsentides.','Järjestikused muutused olid +'+p+'% ja −'+q+'%. Leia nende kahe sammu ekvivalentne üks protsendimuutus.'][phr];
    push({kind:'equivalent-rate',n,p,q,phr,result},question,fmt(rate),[fmt(p-q),fmt(q-p),fmt(p+q)],'Ekvivalentne muutus = ('+fmt(result)+' ÷ '+n+' − 1) × 100% = '+fmt(rate)+'%.');
   }
  }
 } else if(type==='ratio'){
  const totals=level===1?Array.from({length:50},(_,i)=>100+i*2):level===2?Array.from({length:50},(_,i)=>300+i*2):Array.from({length:50},(_,i)=>500+i*2);const parts=Array.from({length:10},(_,i)=>i+1);
  for(let n of totals)for(let a of parts)for(let b of parts)for(let phr=0;phr<3;phr++){if(a===b)continue;const v=n*a/(a+b);push({n,a,b,phr},Q.ratio[phr].replaceAll('{n}',n).replaceAll('{a}',a).replaceAll('{b}',b),v,[n*b/(a+b),n/(a+b),n*a/b],'Jaga kogus suhte osade summaga ja korruta esimese suhtearvuga.');}
 } else if(type==='scale'){
  const scales=level===1?Array.from({length:30},(_,i)=>(i+1)*1000):level===2?Array.from({length:30},(_,i)=>(i+31)*1000):Array.from({length:30},(_,i)=>(i+61)*1000);const distances=Array.from({length:50},(_,i)=>i+1);
  for(let s of scales)for(let d of distances)for(let phr=0;phr<3;phr++){const v=d*s/100;push({s,d,phr},Q.scale[phr].replaceAll('{s}',s).replaceAll('{d}',d),fmt(v),[fmt(d*s/10),fmt(d*s/1000),fmt(d*s/100*10)],'Mõõtkava 1:s tähendab, et 1 cm joonisel vastab s cm tegelikkuses; teisenda sentimeetrid meetriteks.');}
 } else if(type==='motion'){
  const modes=level===1?['meeting']:level===2?['catch-up']:['river-down','river-up'];
  for(const mode of modes)for(let a of [3,4,5,6,8,10,12,15])for(let b of [2,3,4,5,6,8,10,12])for(let t of [1,2,3,4])for(let d of [20,30,40,50,60,70,80,90,100,120,150,180])for(let phr=0;phr<3;phr++){
   let answer,question;
   if(mode==='meeting'){answer=d-(a+b)*t;if(answer<0)continue;question=['Algvahemaa on '+d+' km. Kaks liikujat lähenevad kiirustega '+a+' ja '+b+' km/h. Kui kaugel nad on '+t+' tunni pärast?','Kaks liikujat alustavad '+d+' km kauguselt ja liiguvad teineteisele vastu kiirustega '+a+' ja '+b+' km/h. Leia vahemaa '+t+' tunni pärast.','Leia kahe liikuva objekti vahemaa pärast '+t+' tundi, kui algvahemaa on '+d+' km ning kiirused '+a+' ja '+b+' km/h.'][phr];}
   else if(mode==='catch-up'){if(a<=b)continue;answer=d-(a-b)*t;if(answer<0)continue;question=['Kaks liikurit sõidavad samas suunas. Kiirem alustab '+d+' km aeglasemast tagapool. Nende kiirused on vastavalt '+a+' ja '+b+' km/h. Kui suur on vahemaa '+t+' tunni pärast?','Kiirem liikur alustab '+d+' km aeglasemast tagapool ja sõidab temaga samas suunas. Kiirused on '+a+' ja '+b+' km/h. Kui suur on vahe '+t+' tunni pärast?','Kaks liikurit liiguvad samas suunas ning nende algvahemaa on '+d+' km. Tagapool oleva kiirema kiirus on '+a+' km/h, eespool oleva aeglasema kiirus '+b+' km/h. Leia vahemaa '+t+' tunni pärast.'][phr];}
   else {if(mode==='river-up'&&a<=b)continue;const speed=mode==='river-down'?a+b:a-b;answer=d/speed;question=mode==='river-down'?['Paadi kiirus seisvas vees on '+a+' km/h ja voolu kiirus '+b+' km/h. Kui kaua kulub '+d+' km läbimiseks allavoolu?','Paat liigub allavoolu kiirusega '+speed+' km/h. Kui kaua kestab '+d+' km teekond?','Leia aeg, mille jooksul paat läbib '+d+' km allavoolu, kui paadi kiirus seisvas vees on '+a+' km/h ja vool '+b+' km/h.'][phr]:['Paadi kiirus seisvas vees on '+a+' km/h ja voolu kiirus '+b+' km/h. Kui kaua kulub '+d+' km läbimiseks vastuvoolu?','Paat liigub vastuvoolu kiirusega '+speed+' km/h. Kui kaua kestab '+d+' km teekond?','Leia aeg, mille jooksul paat läbib '+d+' km vastuvoolu, kui paadi kiirus seisvas vees on '+a+' km/h ja vool '+b+' km/h.'][phr];}
   push({mode,a,b,t,d,phr},question,fmt(answer),[],'Kohtumisel liida kiirused; jälitamisel lahuta kiirused. Jõe pärivoolu korral liida voolu kiirus ja vastuvoolu korral lahuta see paadi kiirusest.');
  }
 } else if(type==='average-speed'){
  const speeds=level===1?Array.from({length:40},(_,i)=>10+i):level===2?Array.from({length:40},(_,i)=>50+i):Array.from({length:40},(_,i)=>90+i);
  for(let a of speeds)for(let b of speeds)for(let phr=0;phr<3;phr++){if(a===b)continue;const v=2*a*b/(a+b);push({a,b,phr},Q.average[phr].replaceAll('{a}',a).replaceAll('{b}',b),v,[(a+b)/2,Math.min(a,b),Math.max(a,b)],'Võrdsete teepikkuste korral on keskmine kiirus harmooniline keskmine: 2ab/(a+b), mitte kiiruste aritmeetiline keskmine.');}
 } else if(type==='work'){
  const times=Array.from({length:70},(_,i)=>i+2);
  if(level===1){
   for(const a of times)for(const b of times)for(let phr=0;phr<3;phr++){if(a===b)continue;const rate=1/a+1/b;push({kind:'combined-rate',a,b,phr},Q.work[phr].replaceAll('{a}',a).replaceAll('{b}',b),frac(a+b,a*b),[frac(1,a),frac(1,b),frac(1,a+b)],'Ühise töö tunnitöö = A tunnitöö + B tunnitöö = 1/'+a+' + 1/'+b+' = ('+a+'+'+b+')/('+a+'×'+b+') = '+frac(a+b,a*b)+'.');}
  } else if(level===2){
   for(const a of times)for(const b of times)for(const t of [1,2,3])for(let phr=0;phr<3;phr++){
    if(a===b||t>=a)continue;const remaining=1-t/a,rate=1/a+1/b,joinTime=remaining/rate,total=t+joinTime;
    const questions=['A teeb töö üksi '+a+' tunniga. Ta töötab üksi '+t+' tundi, seejärel liitub B, kes teeks sama töö üksi '+b+' tunniga. Kui kaua kulub töö lõpetamiseks kokku?','Töötaja A alustab üksi ja töötab '+t+' tundi. Seejärel töötavad A ja B koos. A lõpetaks kogu töö '+a+' tunniga, B '+b+' tunniga. Leia kogu kulunud aeg.','A alustab tööd üksinda. '+t+' tunni pärast liitub B. A tööaeg kogu ülesande jaoks oleks '+a+' tundi ja B-l '+b+' tundi. Leia töö valmimise koguaeg.'];
    push({kind:'solo-then-together',a,b,t,phr},questions[phr],fmt(total),[fmt(t+remaining/(1/b)),fmt(remaining/rate),fmt(t+remaining/(1/a))],'A teeb üksi '+t+'/'+a+' tööst. Alles jääb '+fmt(remaining)+'. Koos töötamise kiirus on 1/'+a+' + 1/'+b+'. Ülejäänud aeg = '+fmt(remaining)+' ÷ (1/'+a+' + 1/'+b+'). Koguaeg = '+t+' + '+fmt(joinTime)+' = '+fmt(total)+' tundi.');
   }
  } else {
   for(const a of times)for(const b of times)for(const t of [1,2,3])for(let phr=0;phr<3;phr++){
    if(a===b)continue;const rate=1/a+1/b;if(t*rate>=1)continue;const remaining=1-t*rate,soloTime=remaining/(1/b),total=t+soloTime;
    const questions=['A ja B töötavad koos '+t+' tundi. Seejärel lahkub A. B lõpetaks kogu töö üksi '+b+' tunniga. A teeks kogu töö üksi '+a+' tunniga. Kui kaua kulub tööks kokku?','Kaks töötajat alustavad koos. Pärast '+t+' tundi lahkub A ning B lõpetab ülejäänud töö üksi. Nende individuaalsed tööajad on vastavalt '+a+' ja '+b+' tundi. Leia koguaeg.','A ja B teevad esmalt koos tööd '+t+' tundi. Seejärel jätkab ainult B. A vajaks kogu tööks '+a+' tundi ja B '+b+' tundi. Leia kogu töö kestus.'];
    push({kind:'together-then-solo',a,b,t,phr},questions[phr],fmt(total),[fmt(t+remaining/(1/a)),fmt(remaining/(1/b)),fmt(t+1/rate)],'Koos '+t+' tunniga tehtud töö = '+t+' × (1/'+a+' + 1/'+b+') = '+fmt(t*rate)+'. Alles jääb '+fmt(remaining)+'. B üksi vajab '+fmt(remaining)+' ÷ (1/'+b+') = '+fmt(soloTime)+' tundi. Kokku '+fmt(total)+' tundi.');
   }
  }
 } else if(type==='mixture'){
  const volumes=level===1?Array.from({length:6},(_,i)=>i+1):level===2?Array.from({length:6},(_,i)=>i+7):Array.from({length:6},(_,i)=>i+13);const concentrations=Array.from({length:36},(_,i)=>i+5);
  for(let va of volumes)for(let vb of volumes)for(let ca of concentrations)for(let cb of concentrations)for(let phr=0;phr<3;phr++){if(cb<=ca)continue;
   const answer=(va*ca+vb*cb)/(va+vb);
   const question=['Segatakse '+va+' l '+ca+'% lahust ja '+vb+' l '+cb+'% lahust. Leia saadud segu kontsentratsioon.','Kaks lahust kontsentratsioonidega '+ca+'% ja '+cb+'% segatakse vahekorras '+va+':'+vb+'. Kui suur on segu kontsentratsioon?','Segu valmistatakse '+va+' liitrist '+ca+'% lahusest ja '+vb+' liitrist '+cb+'% lahusest. Arvuta lõplik protsent.'][phr];
   push({va,vb,ca,cb,phr},question,answer,[Math.round((ca+cb)/2),ca,cb],'Segu sisaldusaine kogus liidetakse: (maht₁ × kontsentratsioon₁ + maht₂ × kontsentratsioon₂) / kogumaht.');
  }
 } else if(type==='numeric-sequence'){
  const phrase=Q.sequence;
  if(level===1)for(let start=1;start<=100;start++)for(let step=2;step<=20;step++)for(let variant=0;variant<3;variant++){
   const arr=Array.from({length:5},(_,i)=>start+i*step),next=start+5*step;
   push({kind:'arithmetic',start,step,variant,arr},phrase[variant].replace('{seq}',arr.join(', ')),next,[next+step,next-step,arr[4]+step+1],'Aritmeetilises jadas liidetakse iga kord sama arv.');
  }
  if(level===1)for(let start=1;start<=100;start++)for(let variant=0;variant<3;variant++){
   const ratio=variant===1?2:3,arr=Array.from({length:5},(_,i)=>start*ratio**i),next=start*ratio**5;
   push({kind:'geometric',start,ratio,variant,arr},phrase[variant].replace('{seq}',arr.join(', ')),next,[next*ratio,next/ratio,arr[4]+ratio],'Geomeetrilises jadas korrutatakse iga liige sama teguriga.');
  }
  if(level===2)for(let start=1;start<=100;start++)for(let step=2;step<=20;step++)for(let variant=0;variant<3;variant++){
   const arr=[start,start+step,start+step+1,start+2*step+1,start+2*step+2],next=start+3*step+2;
   push({kind:'alternating',start,step,variant,arr},phrase[variant].replace('{seq}',arr.join(', ')),next,[next+step,next-1,arr[4]+step],'Jada sisaldab kahte vahelduvat sammu.');
  }
  if(level===2)for(let start=1;start<=100;start++)for(let step=2;step<=20;step++)for(let variant=0;variant<3;variant++){
   let x0=start,d=step,arr=[x0];for(let i=0;i<4;i++){x0+=d;arr.push(x0);d+=step;}const next=x0+d;
   push({kind:'growing-difference',start,step,variant,arr},phrase[variant].replace('{seq}',arr.join(', ')),next,[next+step,next-step,arr[4]+step],'Vahed kasvavad iga sammuga sama suuruse võrra.');
  }
  if(level===3)for(let start=1;start<=60;start++)for(let variant=0;variant<3;variant++){
   const arr=Array.from({length:5},(_,i)=>(i+1)**2+start),next=36+start;
   push({kind:'squares-plus',start,variant,arr},phrase[variant].replace('{seq}',arr.join(', ')),next,[next+2,next-2,arr[4]+6],'Liikmed põhinevad järjestikustel ruutarvudel, millele liidetakse sama arv.');
  }
  if(level===3)for(let start=1;start<=60;start++)for(let variant=0;variant<3;variant++){
   const arr=Array.from({length:5},(_,i)=>(i+1)**3-start),next=216-start;
   push({kind:'cubes-minus',start,variant,arr},phrase[variant].replace('{seq}',arr.join(', ')),next,[next+8,next-8,arr[4]+61],'Liikmed põhinevad järjestikustel kuupidel, millest lahutatakse sama arv.');
  }
 } else if(type==='numeric-odd'){
  const phrases=['Milline arv ei sobi arvjada reegliga?','Leia arv, mis rikub jada seaduspära.','Üks arv on jadasse ekslikult lisatud. Milline?'];
  const kinds=level===1?['arithmetic']:level===2?['geometric']:['growing-difference'];
  for(const kind of kinds)for(let start=2;start<=100;start++)for(let step=2;step<=20;step++)for(let oddIndex=0;oddIndex<5;oddIndex++)for(let phr=0;phr<3;phr++){
   let arr=[];
   if(kind==='arithmetic')arr=Array.from({length:5},(_,i)=>start+i*step);
   if(kind==='geometric'){const ratio=step%2?2:3;arr=Array.from({length:5},(_,i)=>start*ratio**i);}
   if(kind==='growing-difference'){let v=start,d=step;arr=[v];for(let i=0;i<4;i++){v+=d;arr.push(v);d+=step;}}
   const original=arr[oddIndex],delta=kind==='geometric'?1:step*2;let outlier=original+delta;while(arr.includes(outlier))outlier++;
   const shown=[...arr];shown[oddIndex]=outlier;
   const choices=arr.filter(v=>v!==original).slice(0,3);
   push({kind,start,step,oddIndex,original,outlier,phr},phrases[phr]+' Jada: '+shown.join(', ')+'.',outlier,choices,'Leia jada reegel ülejäänud liikmete põhjal. Üks arv ei järgi sama reeglit.');
  }

 }
 const result=[...new Map(out.map(x=>[JSON.stringify([x.question,x.answer,[...x.choices].sort()]),x])).values()];CANDIDATE_CACHE.set(cacheKey,result);return result;
}
function semanticParams(type,params){
 const semantic={...params};delete semantic.phr;
 if(type==='numeric-sequence')delete semantic.variant;
 return semantic;
}
function capacity(type,level){
 const a=candidates(type,level),groups=new Map();
 for(const x of a){const key=JSON.stringify(semanticParams(type,x.params));groups.set(key,(groups.get(key)||0)+1);}
 const counts=[...groups.values()];
 return {type,level,total:a.length,unique:groups.size,semanticTasks:groups.size,promptVariants:a.length-groups.size,maxVariantsPerTask:Math.max(0,...counts.map(n=>n-1))};
}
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
function generate(data,{type,level=1}={}){
 const actualLevel=level===0?1+Math.floor(Math.random()*3):level;
 const all=candidates(type,actualLevel),journal=data.curriculumGeneratorJournal||(data.curriculumGeneratorJournal=[]),used=new Set([...journal.flatMap(x=>[x.hash,x.semanticHash].filter(Boolean)),...(data.diagnosticReservedHashes||[])]);
 const signatures=x=>({paramHash:hash(JSON.stringify(semanticParams(type,x.params))),semanticHash:hash(JSON.stringify([type,semanticParams(type,x.params),String(x.answer),x.choices.map(String).sort()]))});
 const avail=shuffle(all.filter(x=>{const h=signatures(x);return !used.has(h.paramHash)&&!used.has(h.semanticHash);}));
 const difficultyOrder=difficultyRanks(all);const rankByItem=new Map(difficultyOrder.map((row,index)=>[row.item,index]));avail.sort((a,b)=>rankByItem.get(a)-rankByItem.get(b));
 if(!avail.length)throw Error('PARAMETER_SPACE_EXHAUSTED:'+type);
 const raw=avail[0];
 const {paramHash:h,semanticHash}=signatures(raw),answer=String(raw.answer),allOptions=shuffle([answer,...raw.choices.map(String).filter(x=>x!==answer).slice(0,3)]);
 const state=data.curriculumPositionState||(data.curriculumPositionState={bag:[],counts:[0,0,0,0]});
 if(!state.bag.length)state.bag=shuffle([0,1,2,3]);
 const pos=state.bag.pop(),options=[...allOptions.filter(x=>x!==answer)];options.splice(pos,0,answer);
 state.counts[pos]=(state.counts[pos]||0)+1;
 journal.push({hash:h,semanticHash,type,level:raw.level,issuedAt:new Date().toISOString()});
 const difficulty=difficultyRanks(all).findIndex(row=>row.item===raw);
 return {...raw,hash:h,paramHash:h,semanticHash,id:'tu-'+h+'-'+journal.length,options:options.map((value,i)=>({value,label:value})),correctPosition:pos,skill:type,difficulty:{score:difficultyRanks(all)[difficulty]?.score??50,rank:difficulty+1,total:all.length}};
}
function explainDistractor(item,selected){
 const p=item.params||{},v=Number(selected),eq=x=>Number.isFinite(x)&&Math.abs(v-x)<1e-8;
 const note=(kind,detail)=>'Tõenäoline viga ('+kind+'): '+detail+' Õige vastus: '+item.answer+'.';
 if(item.type==='percent'){const n=+p.n,r=+p.p;if(eq(n*r))return note('protsent','Jätsid jagamata sajaga.');if(eq(n*(100-r)/100))return note('täiendprotsent','Arvutasid '+(100-r)+'%, mitte '+r+'%.');if(eq(n+r))return note('protsendipunktid','Liitsid protsendimäära arvule otse.');return note('arvutus','Kasuta '+n+' × '+r+'/100.');}
 if(item.type==='reverse-percent'){
 if(p.kind==='part-of-whole'){const part=+p.part,r=+p.p;if(eq(part))return note('osa ja terviku segiajamine','Valisid teadaoleva osa '+part+' terviku asemel. Jaga '+part+' kümnendmurruga '+r+'/100.');if(eq(part*100/(100-r)))return note('täiendprotsent','Kasutasid '+(100-r)+'% asemel antud '+r+'%.');return note('tagurpidi protsent','Tervik = '+part+' ÷ ('+r+'/100).');}
 if(p.kind==='single-change-reverse'){const f=1+(+p.sign)*(+p.p)/100;if(eq(+p.final*f))return note('muutuse suund','Korrutasid lõppväärtust uuesti muutusteguriga. Algväärtuse leidmiseks jaga teguriga '+fmt(f)+'.');if(eq(+p.final))return note('muutuse eiramine','Valisid lõppväärtuse algväärtuseks.');return note('pöördtehe','Jaga lõppväärtus '+p.final+' muutusteguriga '+fmt(f)+'.');}
 if(p.kind==='sequential-reverse'){if(eq(+p.final/(1+(+p.p-+p.q)/100)))return note('protsentide liitmine','Protsendid rakenduvad eri alustele. Jaga lõppväärtus mõlema järjestikuse teguriga.');if(eq(+p.final/(1+(+p.p)/100)))return note('teise muutuse eiramine','Taasta ka teine, '+p.q+'% langus.');return note('kahe muutuse pööramine','Algväärtus = '+p.final+' ÷ '+fmt(1+(+p.p)/100)+' ÷ '+fmt(1-(+p.q)/100)+'.');}
 } if(item.type==='percent-change'){
 const n=+p.n,r=+p.p,s=+p.sign||1;
 if(p.kind==='change-amount'){if(eq(n*(1+s*r/100)))return note('lõppväärtus asemel muutus','Valisid lõppväärtuse. Küsimus küsib ainult muutuse suurust: '+n+' × '+r+'/100.');if(eq(n*r/1000))return note('protsendi kümnendmurd','Kasutasid protsendimäära tuhandikuna. Jaga protsendimäär 100-ga.');return note('muutuse suurus','Muutuse suurus = algväärtus × '+r+'/100.');}
 if(p.kind==='new-value'){if(eq(n*(1-s*r/100)))return note('muutuse suund','Arvutasid vastupidise muutuse.');if(eq(n*(1+s*2*r/100)))return note('topeltmuutus','Rakendasid protsendi kaks korda.');if(eq(n))return note('muutuse eiramine','Jätsid muutuse rakendamata.');return note('lõppväärtus','Lõppväärtus = '+n+' × (1 '+(s>0?'+':'−')+' '+r+'/100).');}
 if(p.kind==='recover-rate'){if(eq(r+5)||eq(Math.max(1,r-5))||eq(r*2))return note('protsendimäär','Jaga muutuse absoluutne suurus algväärtusega ja korruta 100-ga.');return note('suhteline muutus','Protsendimäär = ('+fmt(Math.abs(+p.result-n))+' ÷ '+n+') × 100 = '+r+'%.');}
 } if(item.type==='sequential-percent'){
 const n=+p.n,r=+p.p,q=+p.q;
 if(p.kind==='two-increases'){const first=n*(1+r/100);if(eq(n*(1+(r+q)/100)))return note('protsendimäärade liitmine','Teine tõus arvutatakse juba suurenenud väärtusest, mitte algväärtusest.');if(eq(first))return note('teine samm vahele','Arvutasid ainult esimese tõusu.');if(eq(n*(1+q/100)))return note('esimene samm vahele','Arvutasid ainult teise tõusu algsummalt.');return note('järjestikused tõusud','Arvuta esmalt '+n+' × '+fmt(1+r/100)+' ja seejärel saadud tulemus × '+fmt(1+q/100)+'.');}
 if(p.kind==='increase-decrease'){const first=n*(1+r/100);if(eq(n*(1+(r-q)/100)))return note('protsentide lahutamine','Protsendid rakenduvad eri alustele. Langus tuleb arvutada pärast tõusu saadud väärtusest '+fmt(first)+'.');if(eq(first))return note('teine samm vahele','Rakendasid tõusu, kuid jätsid allahindluse tegemata.');if(eq(n*(1-q/100)))return note('esimene samm vahele','Arvutasid allahindluse algsummalt. Kõigepealt tuleb teha '+r+'% tõus.');return note('tõus ja langus','Arvuta '+n+' × '+fmt(1+r/100)+' × '+fmt(1-q/100)+'.');}
 if(p.kind==='equivalent-rate'){const actual=(+p.result/n-1)*100;if(eq(r-q))return note('protsendipunktide lahutamine','Ekvivalentne netomuutus ei ole lihtsalt '+r+' − '+q+' protsendipunkti, sest teine muutus rakendub uuele väärtusele.');if(eq(q-r))return note('suuna ümberpööramine','Arvutasid muutuste järjekorra või suuna valesti. Arvuta esmalt lõppväärtus ja võrdle seda algväärtusega.');if(eq(r+q))return note('muutuste liitmine','Kasvu ja languse protsente ei liideta. Kasuta järjestikuseid tegureid.');return note('ekvivalentne netomuutus','Netomuutus = ('+fmt(+p.result)+' ÷ '+n+' − 1) × 100 = '+fmt(actual)+'%.');}
 } if(item.type==='ratio'){const n=+p.n,a=+p.a,b=+p.b;if(eq(n*b/(a+b)))return note('osad vahetuses','Arvutasid teise suhteosa, küsiti esimest.');if(eq(n/(a+b)))return note('üks suhteosa','Leidsid ühe ühiku, kuid ei korrutanud seda '+a+'-ga.');return note('suhte valem','Esimene osa = kogus × '+a+'/'+(a+b)+'.');}
 if(item.type==='scale'){const cm=+p.d*+p.s;if(eq(cm/10))return note('ühikud','Teisendasid cm millimeetriteks, mitte meetriteks.');if(eq(cm/1000))return note('ühikud','Sentimeetritest meetriteks jagatakse 100-ga.');return note('mõõtkava','Tegelik kaugus = '+p.d+' × '+p.s+' cm, seejärel jaga 100-ga.');}
 if(item.type==='motion'){
  const m=p.mode,a=+p.a,b=+p.b,t=+p.t,d=+p.d,near=x=>Number.isFinite(x)&&Math.abs(v-x)<0.0051;
  if(m==='meeting'){
   if(near(d+(a+b)*t))return note('vahemaa suurenemine','Lahutasid asemel liitsid lähenejate kiirused. Vahemaa peab vähenema.');
   if(near(d-(a-b)*t))return note('kiiruste lahutamine','Kohtumisel vähenevad vahemaad mõlema kiiruse võrra: kasuta a+b, mitte a−b.');
   if(near(d))return note('liikumise eiramine','Arvesta mõlema liikuja läbitud teepikkust.');
   if(near(d-t*a)||near(d-t*b))return note('ainult ühe liikuri teepikkus','Arvutasid vahemaa muutuse ainult ühe liikuja kiiruse põhjal. Kohtumisel tuleb arvestada mõlema kiirust.');
   if(near(Math.abs(d-(a+b)*t)))return note('absoluutväärtus','Kui arvutus läheb nullist väiksemaks, ei tohi võtta lihtsalt absoluutväärtust; kontrolli, kas nad on juba kohtunud.');
  }
  if(m==='catch-up'){
   if(near(d+(a-b)*t))return note('vahemaa suurenemine','Kiirem liikur on tagapool ja läheneb. Lahuta suhteline teepikkus algvahemaast.');
   if(near(d-(a+b)*t))return note('kiiruste liitmine','Samas suunas liikudes kasuta kiiruste vahet, mitte summat.');
   if(near(d))return note('liikumise eiramine','Arvesta, kui palju kiirem liikur jõuab lähemale.');
   if(near(Math.abs(d-(a-b)*t)))return note('absoluutväärtus','Kui vahe muutub negatiivseks, tähendab see, et kiirem on möödunud; ülesande tingimus tuleb üle kontrollida.');
  }
  if(m==='river-down'){
   if(near(d/(a-b)))return note('voolu suund','Allavoolu liida paadi kiirusele voolu kiirus, ära lahuta.');
   if(near(d/a+b))return note('tehete järjekord','Arvuta esmalt tegelik kiirus a+b ja jaga siis vahemaa selle kiirusega.');
   if(near(2*d/(a+b)))return note('vale keskmine kiirus','Tegemist on ühe suuna teekonnaga, mitte kahe võrdse lõigu keskmise kiirusega.');
   if(near(d/a))return note('voolu eiramine','Allavool suurendab paadi kiirust; arvesta voolu mõju.');
   if(near(d/(a+b/2)))return note('voolukiiruse osaline arvestamine','Kasutasid voolu kiirusest ainult poolt. Allavoolu tegelik kiirus on paadi kiirus + kogu voolu kiirus.');
  }
  if(m==='river-up'){
   if(near(d/(a+b)))return note('voolu suund','Vastuvoolu lahuta voolu kiirus paadi kiirusest, ära liida.');
   if(near(d/a-b))return note('tehete järjekord','Arvuta esmalt tegelik kiirus a−b ja jaga siis vahemaa selle kiirusega.');
   if(near(2*d/(a-b)))return note('vale keskmine kiirus','Tegemist on ühe suuna teekonnaga, mitte kahe võrdse lõigu keskmise kiirusega.');
   if(near(d/a))return note('voolu eiramine','Vastuvool vähendab paadi kiirust; arvesta voolu mõju.');
   if(near(d/(a-b/2)))return note('voolukiiruse osaline arvestamine','Kasutasid voolu kiirusest ainult poolt. Vastuvoolu tegelik kiirus on paadi kiirus − kogu voolu kiirus.');
  }
  return note('suhteline kiirus','Vali õige suhteline kiirus: kohtumisel a+b, jälitamisel a−b, allavoolu a+b ja vastuvoolu a−b.');
 }
 if(item.type==='average-speed'){const a=+p.a,b=+p.b;if(eq((a+b)/2))return note('aritmeetiline keskmine','Võrdsete teepikkuste korral kasuta harmoonilist keskmist 2ab/(a+b).');if(eq(Math.min(a,b))||eq(Math.max(a,b)))return note('üks lõik','Arvesta mõlemat võrdset teepikkust.');return note('keskmine kiirus','Kasuta 2 × '+a+' × '+b+' / ('+a+' + '+b+').');}
 if(item.type==='work'){
 const a=+p.a,b=+p.b,t=+p.t;
 if(p.kind==='combined-rate'){if(eq(1/a)||eq(1/b))return note('üks töötaja','Küsimus küsib mõlema töötaja ühist tunnitööd. Liida 1/'+a+' ja 1/'+b+'.');if(eq(a*b/(a+b)))return note('ühine tööaeg','Leidsid aja, mis kuluks neil koos kogu töö lõpetamiseks. Küsimus küsib ühe tunni jooksul tehtavat tööosa.');return note('tunnitööde liitmine','Ühine tunnitöö = 1/'+a+' + 1/'+b+'.');}
 if(p.kind==='solo-then-together'){const rem=1-t/a,rate=1/a+1/b;if(eq(t+rem/(1/b)))return note('B üksinda','Pärast '+t+' tundi peab töö lõpetama A ja B koos, mitte ainult B.');if(eq(rem/rate))return note('koguaeg','Leidsid ainult pärast B liitumist kuluva aja. Lisa sellele A esimesed '+t+' tundi.');if(eq(t+rem/(1/a)))return note('koostöökiirus','Pärast liitumist tuleb liita mõlema töötaja tunnitöö.');return note('etapiviisiline töö','Esimene etapp: '+t+'/'+a+' tööst. Teises etapis jaga allesjäänud töö ühise tunnitööga 1/'+a+' + 1/'+b+'.');}
 if(p.kind==='together-then-solo'){const rem=1-t*(1/a+1/b);if(eq(t+rem/(1/a)))return note('vale töötaja','Pärast A lahkumist jätkab ainult B. Kasuta B tunnitööd 1/'+b+'.');if(eq(rem/(1/b)))return note('koguaeg','Leidsid ainult B lõpetamise aja. Lisa sellele esimesed '+t+' tundi, mil töötati koos.');if(eq(t+1/(1/a+1/b)))return note('etappide segiajamine','Pärast '+t+' tundi koos töötamist A lahkub. Viimase etapi kiirus on ainult 1/'+b+'.');return note('etapiviisiline töö','Koos tehtud osa = '+t+' × (1/'+a+' + 1/'+b+'). Seejärel jaga jääk B tunnitööga 1/'+b+'.');}
 } if(item.type==='mixture'){const a=+p.va,b=+p.vb,x=+p.ca,y=+p.cb;if(eq((x+y)/2))return note('lihtne keskmine','Kasuta mahuga kaalutud keskmist.');if(eq(x)||eq(y))return note('üks lahus','Arvesta mõlema lahuse mahtu ja kontsentratsiooni.');return note('kaalutud keskmine','Arvuta ('+a+'×'+x+' + '+b+'×'+y+') / ('+a+'+'+b+').');}
 return 'Valitud vastus ei sobi. Kontrolli arvutuskäiku. '+(item.explanation||'');
}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return(h>>>0).toString(16).padStart(8,'0');}
const TYPES=['percent','reverse-percent','percent-change','sequential-percent','ratio','scale','motion','average-speed','work','mixture','numeric-sequence','numeric-odd'];
const providerApi={TYPES,candidates,capacity,generate,hash,explainDistractor,difficultyFeatures,difficultyRanks};
if(typeof module==='object'&&module.exports)module.exports=providerApi;
if(typeof globalThis!=='undefined')globalThis.TUCurriculumGenerator=providerApi;
})();