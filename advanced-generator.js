/* TÜ Academic Test — generator wave 2
 * Divisibility, probability, grid areas, data graphs and reasoning.
 * No prewritten item bank. Every item is assembled from parameters.
 */
(() => {
'use strict';
const rand=n=>Math.floor(Math.random()*n);
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=rand(i+1);[b[i],b[j]]=[b[j],b[i]];}return b;};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const lcm=(a,b)=>a*b/gcd(a,b);
const frac=(n,d)=>{const g=gcd(n,d)||1;n/=g;d/=g;return d===1?String(n):n+'/'+d;};
const fmt=n=>Number.isInteger(n)?String(n):String(Number(n.toFixed(2)));
const svgBars=(vals,labels)=>'<svg viewBox="0 0 320 190" role="img" aria-label="tulpdiagramm; loe väärtus vertikaalteljelt"><path d="M38 10 V150 H305" stroke="#66758b" fill="none"/>'+[0,2,4,6,8,10].map(v=>'<path d="M38 '+(145-v*11)+' H300" stroke="#d7e0eb" stroke-width="1"/><text x="30" y="'+(149-v*11)+'" text-anchor="end" font-size="9" fill="#66758b">'+v+'</text>').join('')+vals.map((v,i)=>'<rect x="'+(55+i*58)+'" y="'+(145-v*11)+'" width="28" height="'+(v*11)+'" fill="#1264d8"/><text x="'+(69+i*58)+'" y="166" text-anchor="middle" font-size="10">'+labels[i]+'</text>').join('')+'</svg>';
const svgChart=(vals,labels,kind='bar')=>{
 if(kind==='bar')return svgBars(vals,labels);
 if(kind==='line'){const y=v=>140-v*11,pts=vals.map((v,i)=>(55+i*72)+','+y(v)).join(' ');return '<svg viewBox="0 0 320 190" role="img" aria-label="joondiagramm; loe väärtus vertikaalteljelt"><path d="M38 10 V150 H305" stroke="#66758b" fill="none"/>'+[0,2,4,6,8,10].map(v=>'<path d="M38 '+y(v)+' H300" stroke="#d7e0eb" stroke-width="1"/><text x="30" y="'+(y(v)+4)+'" text-anchor="end" font-size="9" fill="#66758b">'+v+'</text>').join('')+'<polyline points="'+pts+'" fill="none" stroke="#1264d8" stroke-width="3"/>'+vals.map((v,i)=>'<circle cx="'+(55+i*72)+'" cy="'+y(v)+'" r="4" fill="#1264d8"/><text x="'+(55+i*72)+'" y="166" text-anchor="middle" font-size="10">'+labels[i]+'</text>').join('')+'</svg>';}
 const total=vals.reduce((s,v)=>s+v,0);let angle=-90;const colors=['#1264d8','#4d91eb','#8ab7f2','#c6dcfa'];
 const sectors=vals.map((v,i)=>{const end=angle+v/total*360,rad=a=>a*Math.PI/180,x1=90+70*Math.cos(rad(angle)),y1=90+70*Math.sin(rad(angle)),x2=90+70*Math.cos(rad(end)),y2=90+70*Math.sin(rad(end)),large=end-angle>180?1:0,path='M90 90 L'+x1+' '+y1+' A70 70 0 '+large+' 1 '+x2+' '+y2+' Z';const s='<path d="'+path+'" fill="'+colors[i]+'" stroke="#fff" stroke-width="1"/>';angle=end;return s;}).join('');
 return '<svg viewBox="0 0 280 180" role="img" aria-label="sektordiagramm">'+sectors.replaceAll('cx="90"','cx="80"').replaceAll('cy="90"','cy="90"')+vals.map((v,i)=>'<rect x="170" y="'+(25+i*32)+'" width="10" height="10" fill="'+colors[i]+'"/><text x="185" y="'+(34+i*32)+'" font-size="11">'+labels[i]+': '+v+'</text>').join('')+'</svg>';
};
const svgDataChart=(series,labels,{kind='bar',max=10}={})=>{
 const colors=['#1264d8','#e07828'],y=v=>145-(v/max)*120;
 if(kind==='pie'){const vals=series[0].values,total=vals.reduce((a,b)=>a+b,0);let angle=-90;const sectors=vals.map((v,i)=>{const end=angle+v/total*360,rad=a=>a*Math.PI/180,x1=90+70*Math.cos(rad(angle)),y1=90+70*Math.sin(rad(angle)),x2=90+70*Math.cos(rad(end)),y2=90+70*Math.sin(rad(end)),large=end-angle>180?1:0,path='M90 90 L'+x1+' '+y1+' A70 70 0 '+large+' 1 '+x2+' '+y2+' Z';angle=end;return '<path d="'+path+'" fill="'+colors[i]+'" stroke="#fff"/>';}).join('');return '<svg viewBox="0 0 300 190" role="img" aria-label="sektordiagramm">'+sectors+vals.map((v,i)=>'<rect x="175" y="'+(35+i*30)+'" width="10" height="10" fill="'+colors[i]+'"/><text x="192" y="'+(44+i*30)+'" font-size="11">'+labels[i]+': '+(v*1000)+' ('+Math.round(v/total*100)+'%)</text>').join('')+'</svg>';}
 const ticks=[0,Math.round(max/4),Math.round(max/2),Math.round(max*3/4),max],grid=ticks.map(v=>'<path d="M38 '+y(v)+' H300" stroke="#d7e0eb"/><text x="30" y="'+(y(v)+4)+'" text-anchor="end" font-size="9" fill="#66758b">'+v+'</text>').join('');
 const plots=series.map((ser,si)=>kind==='bar'?ser.values.map((v,i)=>'<rect x="'+(48+i*62+si*18)+'" y="'+y(v)+'" width="15" height="'+(145-y(v))+'" fill="'+colors[si]+'"/>').join(''):'<polyline points="'+ser.values.map((v,i)=>(58+i*70)+','+y(v)).join(' ')+'" fill="none" stroke="'+colors[si]+'" stroke-width="3"/>'+ser.values.map((v,i)=>'<circle cx="'+(58+i*70)+'" cy="'+y(v)+'" r="4" fill="'+colors[si]+'"/>').join('')).join('');
 const labs=labels.map((v,i)=>'<text x="'+(58+i*70)+'" y="166" text-anchor="middle" font-size="10">'+v+'</text>').join(''),legend=series.map((v,i)=>'<rect x="'+(42+i*130)+'" y="178" width="9" height="9" fill="'+colors[i]+'"/><text x="'+(55+i*130)+'" y="186" font-size="9">'+v.name+'</text>').join('');
 return '<svg viewBox="0 0 320 195" role="img" aria-label="andmegraafik"><path d="M38 10 V150 H305" stroke="#66758b" fill="none"/>'+grid+plots+labs+legend+'</svg>';
};
const svgGrid=(w,h,cutW,cutH,cutType='rect')=>'<svg viewBox="0 0 180 140" role="img" aria-label="ruudustikuga pindala"><rect x="10" y="10" width="'+(w*10)+'" height="'+(h*10)+'" fill="#9cc5ff" stroke="#1264d8" stroke-width="2"/>'+Array.from({length:w-1},(_,i)=>'<path d="M'+(20+i*10)+' 10 V'+(10+h*10)+'" stroke="#fff"/>').join('')+Array.from({length:h-1},(_,i)=>'<path d="M10 '+(20+i*10)+' H'+(10+w*10)+'" stroke="#fff"/>').join('')+(cutW&&cutH?(cutType==='triangle'||cutType==='double-triangle'?'<path d="M'+(10+(w-cutW)*10)+' '+(10+h*10)+' L'+(10+w*10)+' '+(10+h*10)+' L'+(10+w*10)+' '+(10+(h-cutH)*10)+' Z" fill="#fff" stroke="#1264d8" stroke-dasharray="3 2"/>':'<rect x="'+(10+(w-cutW)*10)+'" y="'+(10+(h-cutH)*10)+'" width="'+(cutW*10)+'" height="'+(cutH*10)+'" fill="#fff" stroke="#1264d8" stroke-dasharray="3 2"/>')+(cutType==='double-triangle'?'<path d="M10 10 L'+(10+cutW*10)+' 10 L10 '+(10+cutH*10)+' Z" fill="#fff" stroke="#1264d8" stroke-dasharray="3 2"/>':''):'')+'</svg>';
const make=(type,level,params,question,answer,wrong,explanation)=>{
 const a=String(answer),w=[...new Set(wrong.map(String).filter(x=>x!==a))];
 if(type==='probability'||type==='dice-probability'){
  const valueOf=v=>{const parts=String(v).split('/').map(Number);return parts.length===2?parts[0]/parts[1]:Number(v);};
  const valid=v=>Number.isFinite(valueOf(v))&&valueOf(v)>=0&&valueOf(v)<=1;
  const unique=[];for(const v of w)if(valid(v)&&!unique.some(x=>Math.abs(valueOf(x)-valueOf(v))<1e-12))unique.push(v);
  w.splice(0,w.length,...unique);
  const [num,den]=a.split('/').map(Number);
  const fallbacks=[frac(Math.max(0,num-1),den),frac(Math.min(den,num+1),den),frac(num,den+1),frac(Math.max(0,den-num),den),frac(1,Math.max(2,den)),frac(num,den*2),frac(Math.max(0,num-1),den+1),frac(Math.min(den,num+1),den+1),frac(1,3),frac(2,3),frac(1,4),frac(3,4),frac(1,5),frac(2,5)];
  for(const v of fallbacks)if(valid(v)&&Math.abs(valueOf(v)-valueOf(a))>1e-12&&!w.some(x=>Math.abs(valueOf(x)-valueOf(v))<1e-12)&&w.length<3)w.push(v);
 }else{
  let n=1;
  if(a.includes('/')){const [num,den]=a.split('/').map(Number);const fallbacks=[frac(num+1,den),frac(Math.max(0,num-1),den),frac(num,den+1),frac(Math.max(0,den-num),den)];for(const v of fallbacks)if(v!==a&&!w.includes(v)&&w.length<3)w.push(v);}
  else while(w.length<3&&n<20){const v=String(Number(a)+n);if(v!==a&&!w.includes(v))w.push(v);n++;}
 }
 if(w.length<3)throw Error('DISTRACTOR_SHORTAGE:'+type);
 return {type,level,params,question,answer:a,choices:w.slice(0,3),explanation};
};
const permutations=a=>a.length===1?[a]:a.flatMap((v,i)=>permutations(a.filter((_,j)=>j!==i)).map(p=>[v,...p]));
const minimumConsistentClues=(solutions,facts,accept,required)=>{
 let remaining=[...solutions],chosen=[];
 while(!accept(remaining)){
  let best=null,bestRemaining=remaining.length;
  for(const fact of facts){if(chosen.includes(fact))continue;const next=remaining.filter(solution=>required(solution,fact));if(next.length<bestRemaining){best=fact;bestRemaining=next.length;}}
  if(!best||bestRemaining===remaining.length)return null;
  chosen.push(best);remaining=remaining.filter(solution=>required(solution,best));
 }
 for(let i=chosen.length-1;i>=0;i--){const trial=chosen.filter((_,j)=>j!==i),left=solutions.filter(solution=>trial.every(f=>required(solution,f)));if(accept(left))chosen=trial;}
 return {clues:chosen,solutions:solutions.filter(solution=>chosen.every(f=>required(solution,f)))};
};
const CANDIDATE_CACHE=new Map(),HASH_CACHE=new WeakMap();
function candidates(type,level=1){
 const cacheKey=type+':'+level;if(CANDIDATE_CACHE.has(cacheKey))return CANDIDATE_CACHE.get(cacheKey);
 const out=[],push=(p,q,a,w,e)=>out.push(make(type,level,p,q,a,w,e));
 if(type==='divisibility'){
  if(level===1){
   const divisors=[2,3,5,9,10];
   for(let n=100;n<=999;n++)for(const d of divisors)for(let phr=0;phr<3;phr++){
    const divisible=n%d===0,answer=divisible?'Jah':'Ei';
    const question=['Kas arv '+n+' jagub arvuga '+d+'?','Otsusta, kas '+n+' jagub '+d+'-ga ilma jäägita.','Kas arvu '+n+' saab jagada '+d+'-ga nii, et jääk on 0?'][phr];
    const wrong=divisible?['Ei','Ainult siis, kui arv on paaris','Seda ei saa määrata']:['Jah','Ainult siis, kui arv lõpeb nulliga','Seda ei saa määrata'];
    push({kind:'divisibility-test',n,d,phr},question,answer,wrong,'Kontrolli jaguvuse tunnust: 2-ga jagub paarisarv; 5-ga lõpeb arv 0 või 5-ga; 10-ga lõpeb 0-ga; 3-ga jagub, kui numbrite summa jagub 3-ga; 9-ga kehtib sama tunnus arvuga 9.');
   }
  }else if(level===2){
   const pairs=[];for(let a=12;a<=72;a+=6)for(let b=4;b<=36;b+=4)if(a!==b)pairs.push([a,b]);
   for(const [a,b] of pairs)for(const kind of ['gcd','lcm'])for(let phr=0;phr<3;phr++){
    const answer=kind==='gcd'?gcd(a,b):lcm(a,b);
    const question=kind==='gcd'?['Leia arvude '+a+' ja '+b+' suurim ühistegur.','Kahe nöörijupi pikkus on '+a+' cm ja '+b+' cm. Leia pikim võimalik võrdse pikkusega tükk, millega mõlemad saab jäägita jaotada.','Millise suurima pikkusega võrdseteks osadeks saab '+a+' cm ja '+b+' cm lõigata ilma jäägita?'][phr]:['Leia arvude '+a+' ja '+b+' vähim ühiskordne.','Kaks bussi väljuvad samast peatusest iga '+a+' ja '+b+' minuti järel. Mitme minuti pärast väljuvad nad taas koos?','Milline on väikseim positiivne arv, mis jagub nii '+a+' kui ka '+b+'-ga?'][phr];
    const wrong=kind==='gcd'?[a+b,lcm(a,b),Math.max(a,b)]:[a*b,gcd(a,b),answer+Math.min(a,b)];
    push({kind,a,b,phr},question,answer,wrong,kind==='gcd'?'Suurim ühistegur on suurim arv, mis jagab mõlemad arvud jäägita.':'Vähim ühiskordne on väikseim positiivne arv, mis jagub mõlema arvuga.');
   }
  }else{
   const moduli=[3,4,5,7,8,9],coprime=(a,b)=>gcd(a,b)===1;
   for(const m of moduli)for(const n of moduli)if(m!==n&&coprime(m,n))for(let r=1;r<m;r++)for(let s=1;s<n;s++)for(const floor of [20,40,60])for(let phr=0;phr<3;phr++){
    const period=m*n;let answer=null;for(let x=floor;x<floor+period;x++)if(x%m===r&&x%n===s){answer=x;break;}
    if(answer===null)continue;
    const question=['Leia väikseim arv, mis on vähemalt '+floor+', jagamisel '+m+'-ga annab jäägi '+r+' ja jagamisel '+n+'-ga jäägi '+s+'.','Arv on vähemalt '+floor+'. Selle jagamisel '+m+'-ga jääb üle '+r+' ja jagamisel '+n+'-ga jääb üle '+s+'. Leia vähim võimalik arv.','Leia vähim täisarv x ≥ '+floor+', mille korral x mod '+m+' = '+r+' ja x mod '+n+' = '+s+'.'][phr];
    push({kind:'combined-remainder',m,n,r,s,floor,phr},question,answer,[answer+1,answer+2,answer+3],'Otsi arv, mis täidab mõlemad jäägitingimused korraga. Kuna jagajad on ühistegurita, kordub lahendite muster perioodiga '+period+'. Vali tingimustele vastavatest arvudest vähim, mis ei ole väiksem kui '+floor+'.');
   }
  }
 }else if(type==='probability'){
  if(level===1){
   for(let red=1;red<=80;red++)for(let blue=1;blue<=80;blue++)for(let phr=0;phr<3;phr++){
    const total=red+blue,answer=frac(red,total);
    const question=['Kotis on '+red+' punast ja '+blue+' sinist kuuli. Mis on tõenäosus võtta juhuslikult punane kuul?','Leia punase kuuli võtmise tõenäosus, kui kotis on '+red+' punast ja '+blue+' sinist kuuli.','Kotis on kokku '+total+' kuuli, neist '+red+' punast. Leia punase kuuli tõenäosus.'][phr];
    push({kind:'single-draw',red,blue,phr},question,answer,[frac(blue,total),frac(1,total),frac(red,blue)],'Ühe juhusliku võtmise korral on tõenäosus sobivate kuulide arv jagatud kõigi kuulide arvuga.');
   }
  }else if(level===2){
   for(let red=2;red<=60;red++)for(let blue=1;blue<=60;blue++)for(let phr=0;phr<3;phr++){
    const total=red+blue,answer=frac(red*(red-1),total*(total-1));
    const question=['Kotis on '+red+' punast ja '+blue+' sinist kuuli. Leia tõenäosus võtta kaks punast kuuli järjest ilma tagasipanekuta.','Kaks kuuli võetakse järjest tagasi panemata. Kui kotis on '+red+' punast ja '+blue+' sinist kuuli, mis on tõenäosus, et mõlemad on punased?','Leia kahe punase kuuli järjestikuse võtmise tõenäosus, kui kotis on '+red+' punast ja '+blue+' sinist kuuli.'][phr];
    push({kind:'two-red-no-replacement',red,blue,phr},question,answer,[frac(red*red,total*total),frac(red,total),frac((red-1),total-1)],'Esimese punase kuuli tõenäosus on r/N. Kuna kuuli tagasi ei panda, on teise punase tõenäosus (r−1)/(N−1). Korruta need tõenäosused.');
   }
  }else{
   const choose=(n,k)=>{if(k<0||k>n)return 0;let v=1;for(let i=1;i<=k;i++)v=v*(n-i+1)/i;return Math.round(v);};
   for(let red=1;red<=60;red++)for(let blue=2;blue<=60;blue++)if(red+blue>=3)for(let phr=0;phr<3;phr++){
    const total=red+blue,all=choose(total,3),none=choose(blue,3),answer=frac(all-none,all);
    const question=['Kotis on '+red+' punast ja '+blue+' sinist kuuli. Võetakse korraga kolm kuuli. Leia tõenäosus, et vähemalt üks kuul on punane.','Kolm kuuli valitakse kotist ilma tagasipanekuta. Kui kotis on '+red+' punast ja '+blue+' sinist kuuli, leia vähemalt ühe punase kuuli saamise tõenäosus.','Kotis on '+red+' punast ja '+blue+' sinist kuuli. Kolm kuuli võetakse tagasi panemata. Kui suur on tõenäosus, et valikus leidub vähemalt üks punane kuul?'][phr];
    push({kind:'three-draw-at-least-one-red',red,blue,phr},question,answer,[frac(none,all),frac(choose(red,3),all),frac(red,total)],'Kasuta vastandsündmust. P(vähemalt üks punane) = 1 − P(kõik kolm on sinised). Kõigi kolmikute arv on C(N,3), ainult sinistest koosnevate kolmikute arv C(b,3).');
   }
  }
 }else if(type==='dice-probability'){
  if(level===1){
   for(let sides=4;sides<=100;sides+=2)for(let threshold=1;threshold<sides;threshold++)for(let phr=0;phr<3;phr++){
    const answer=frac(sides-threshold,sides);
    const question=['Visatakse üks õiglane '+sides+'-tahuline täring. Leia tõenäosus saada tulemus, mis on suurem kui '+threshold+'.','Kui suur on tõenäosus, et '+sides+'-tahulise täringu tulemus ületab arvu '+threshold+'?','Ühe õiglase '+sides+'-tahulise täringu viskel leia sündmuse X > '+threshold+' tõenäosus.'][phr];
    push({kind:'one-die-greater-than',sides,threshold,phr},question,answer,[frac(threshold,sides),frac(1,sides),frac(sides-threshold-1,sides)],'Tulemused suuremad kui '+threshold+' on '+(sides-threshold)+'; kõiki võimalikke tulemusi on '+sides+'. Jaga soodsate tulemuste arv kõigi tulemustega.');
   }
  }else if(level===2){
   for(let sides=4;sides<=100;sides+=2)for(let target=2;target<=2*sides;target++)for(let phr=0;phr<3;phr++){
    let count=0;for(let a=1;a<=sides;a++)for(let b=1;b<=sides;b++)if(a+b===target)count++;
    const answer=frac(count,sides*sides);
    const question=['Visatakse korraga kahte õiglast '+sides+'-tahulist täringut. Leia tõenäosus, et silmade summa on '+target+'.','Kahe '+sides+'-tahulise täringu viskel peab summa olema '+target+'. Kui suur on tõenäosus?','Leia kahe sõltumatu '+sides+'-tahulise täringu korral sündmuse summa = '+target+' tõenäosus.'][phr];
    push({kind:'two-dice-exact-sum',sides,target,phr},question,answer,[frac(Math.max(0,count-1),sides*sides),frac(Math.min(sides*sides,count+1),sides*sides),frac(1,sides)],'Loenda järjestatud paarid (a,b), mille korral a+b='+target+'. Võimalikke järjestatud paare on '+sides+'²='+sides*sides+'.');
   }
  }else{
   // L3 combines two conditions over the 36 ordered outcomes of two fair dice.
   for(let sides=4;sides<=20;sides+=2)for(let divisor=2;divisor<=5;divisor++)for(let topCount=1;topCount<=3;topCount++)for(let phr=0;phr<3;phr++){
    const threshold=sides-topCount+1;
    let favourable=0;
    for(let a=1;a<=sides;a++)for(let b=1;b<=sides;b++){
     if((a+b)%divisor===0&&(a>=threshold||b>=threshold))favourable++;
    }
    const answer=frac(favourable,sides*sides);
    const question=[
     'Visatakse kaks õiglast '+sides+'-tahulist täringut. Leia tõenäosus, et summa jagub '+divisor+'-ga ja vähemalt üks tulemus on vähemalt '+threshold+'.',
     'Kahe sõltumatu '+sides+'-tahulise täringu korral peavad korraga kehtima kaks tingimust: summa jagub '+divisor+'-ga ning vähemalt üks täring näitab '+threshold+' või rohkem. Leia tõenäosus.',
     'Leia kahe '+sides+'-tahulise täringu viskel sündmuse (summa mod '+divisor+' = 0) JA (max tulemus ≥ '+threshold+') tõenäosus.'
    ][phr];
    push({kind:'two-dice-intersection',sides,divisor,topCount,threshold,phr},question,answer,[frac(sides*sides-favourable,sides*sides),frac(Math.max(0,favourable-1),sides*sides),frac(Math.min(sides*sides,favourable+1),sides*sides)],'Loenda kõik järjestatud paarid (a,b), kokku '+sides+'². Jäta alles ainult paarid, mille summa jagub '+divisor+'-ga JA milles vähemalt üks tulemus on vähemalt '+threshold+'. Mõlemad tingimused peavad kehtima korraga.');
   }
  }
 }else if(type==='grid-area'){
   const cutType=level===1?'rect':level===2?'triangle':'double-triangle';
   for(let w=5;w<=12;w++)for(let h=4;h<=10;h++)for(let cw=1;cw<w-1;cw++)for(let ch=1;ch<h-1;ch++)for(let phr=0;phr<3;phr++){
    if(cutType==='double-triangle'&&cw*2>w&&ch*2>h)continue;
    const total=w*h,cut=cutType==='rect'?cw*ch:cutType==='triangle'?cw*ch/2:cw*ch,ans=total-cut;
    if(!Number.isInteger(ans))continue;
    const prompts=level===1?[
     'Eemalda ruudustikust valge ristkülik ja arvuta siniseks jääva osa pindala.',
     'Leia sinise piirkonna pindala, kui valge ristkülikukujuline osa eemaldatakse.',
     'Arvuta kogu ristküliku pindala ja lahuta sellest valge ristküliku pindala.'
    ]:level===2?[
     'Valge väljalõige on täisnurkne kolmnurk. Leia sinise piirkonna pindala.',
     'Arvuta sinine pindala, lahutades ristkülikust ühe kolmnurkse väljalõike.',
     'Leia allesjäänud pindala, kui ristküliku nurgast eemaldatakse näidatud täisnurkne kolmnurk.'
    ]:[
     'Ristkülikust eemaldatakse kaks täisnurkset kolmnurka. Leia sinise piirkonna pindala.',
     'Arvuta siniseks jääv pindala, lahutades kogu ristkülikust mõlema kolmnurga pindalad.',
     'Leia allesjäänud pindala pärast kahe vastasnurkse kolmnurkse osa eemaldamist.'
    ];
    push({w,h,cw,ch,cutType,phr},prompts[phr]+'<div class="shape-row">'+svgGrid(w,h,cw,ch,cutType)+'</div>',ans,[total,cut,total-2*cut],'L1: lahuta ristküliku pindala. L2: kolmnurga pindala on alus × kõrgus / 2. L3: liida kahe eraldi täisnurkse kolmnurga pindalad (igaüks alus × kõrgus / 2) ja lahuta nende summa algsest ristkülikust.');
   }
  }else if(type==='data-graph'){
  const labels=['I','II','III','IV'];
  if(level===1){
   for(let a=1;a<=9;a++)for(let b=1;b<=9;b++)for(let c=1;c<=9;c++)for(let d=1;d<=9;d++)for(let idx=0;idx<4;idx++){
    const vals=[a,b,c,d].map(v=>v*10),answer=vals[idx],wrong=[vals[(idx+1)%4],vals[(idx+2)%4],vals[(idx+3)%4]];
    push({kind:'single-series-read',vals,idx,chart:'bar',scale:10},'Diagrammi teljel on skaala ×10. Leia perioodi '+labels[idx]+' väärtus.'+'<div class="shape-row">'+svgDataChart([{name:'Müük',values:[a,b,c,d]}],labels,{kind:'bar',max:10})+'</div>',answer,wrong,'Loe tulba kõrgus teljelt ja korruta see kümnega. Skaala ×10 tähendab, et üks ühik graafikul vastab kümnele tegelikule ühikule.');
   }
  }else if(level===2){
   for(let a=1;a<=4;a++)for(let b=1;b<=4;b++)for(let c=1;c<=4;c++)for(let d=1;d<=4;d++)for(let e=1;e<=4;e++)for(let f=1;f<=4;f++){
    const x=[a,b,c,d],y=[e,f,5-e,5-f];if(x.every((v,i)=>v===y[i]))continue;
    const idx=(a+b+c+d+e+f)%3,dx=x[idx+1]-x[idx],dy=y[idx+1]-y[idx],answer=(dx-dy)*100,wrong=[(dx+dy)*100,(dy-dx)*100,dx*100];
    push({kind:'two-series-change-difference',x,y,idx,scale:100},'Graafikul on kaks näitajat, skaala ×100. Kui palju erineb sinise joone muutus oranži joone muutusest perioodide '+labels[idx]+' ja '+labels[idx+1]+' vahel?'+'<div class="shape-row">'+svgDataChart([{name:'Sinine',values:x},{name:'Oranž',values:y}],labels,{kind:'line',max:4})+'</div>',answer,wrong,'Arvuta mõlema joone muutus: hilisem väärtus miinus varasem väärtus. Lahuta sinise joone muutusest oranži joone muutus ning korruta tulemus sajaga.');
   }
  }else{
   for(let a=10;a<=40;a+=5)for(let b=10;b<=40;b+=5)for(let c=10;c<=40;c+=5)for(let d=10;d<=40;d+=5){
    const vals=[a,b,c,d],total=vals.reduce((u,v)=>u+v,0),idx=(a+b+c+d)%4,share=vals[idx]/total*100,answer=Math.round(share/5)*5,wrong=[Math.max(0,answer-10),Math.min(100,answer+10),Math.round(vals[idx]/Math.max(...vals)*100/5)*5];
    push({kind:'approximate-share',vals,idx,scale:1000,chart:'pie'},'Sektordiagramm näitab nelja perioodi väärtusi skaalal ×1000. Ligikaudu mitu protsenti moodustab periood '+labels[idx]+' kogusummast?'+'<div class="shape-row">'+svgDataChart([{name:'Osakaal',values:vals}],labels,{kind:'pie'})+'</div>',answer,wrong,'Jaga valitud sektori väärtus kõigi sektorite summaga ja korruta sajaga. Ümarda lähima viie protsendipunktini.');
   }
  }
 }else if(type==='ligikaudu'){
  const labels=['A','B','C','D'];
  const offset=(level-1)*100,chart=level===2?'line':'bar',max=offset+100;
  const buckets=Array.from({length:10},(_,i)=>offset+i*10);
  const interval=b=>[b,b+9];
  const formatInterval=b=>b+'–'+(b+9);
  let made=0;
  outer: for(let a=offset+10;a<offset+100;a++)for(let b=offset+10;b<offset+100;b++)for(let cc=offset+10;cc<offset+100;cc++)for(let d=offset+10;d<offset+100;d++){
   const vals=[a,b,cc,d],idx=(a*3+b*5+cc*7+d*11)%4,truth=vals[idx],key=Math.floor(truth/10)*10,others=buckets.filter(x=>x!==key).sort((x,y)=>Math.abs(x-key)-Math.abs(y-key)).slice(0,3);
   if(others.length!==3||others.some(x=>truth>=x&&truth<=x+9))continue;
   const wrong=others.map(formatInterval),correct=formatInterval(key),phr=(a+b+cc+d)%3;
   const prompts=['Hinda graafiku põhjal ligikaudset väärtust. Millises vahemikus asub perioodi '+labels[idx]+' tegelik väärtus?','Loe väärtus graafikult ligikaudselt. Vali ainus vahemik, kuhu perioodi '+labels[idx]+' väärtus kuulub.','Graafik ei nõua täpset arvutust. Milline intervall sisaldab perioodi '+labels[idx]+' tegelikku väärtust?'];
   push({kind:'interval-read',vals,idx,trueValue:truth,keyInterval:interval(key),distractorIntervals:others.map(interval),chart,axisMax:max,phr},prompts[phr]+'<div class="shape-row">'+svgDataChart([{name:'Näitajad',values:vals}],labels,{kind:chart,max})+'</div>',correct,wrong,'Loe tulba või joone kõrgus telje skaalalt. Täpne väärtus on '+truth+'; see kuulub vahemikku '+correct+'. Ligikaudne lugemine tähendab vahemiku valimist, mitte väärtuse väljamõtlemist.');
   made++;if(made>=1500)break outer;
  }
  if(made<1500)throw Error('INSUFFICIENT_LIGIKAUUDU_CAPACITY:'+level+':'+made);
 }else if(type==='graph-assertion'){
  const labels=['A','B','C','D'];
  const chart=level===1?'bar':'line';
  for(let a=2;a<=9;a++)for(let b=2;b<=9;b++)for(let cc=2;cc<=9;cc++)for(let d=2;d<=9;d++){
   const vals=[a,b,cc,d];if(new Set(vals).size!==4)continue;
   if(level===1){
    const maxIdx=vals.indexOf(Math.max(...vals));
    const claims=vals.map((v,i)=>'Suurim väärtus oli perioodil '+labels[i]+'.');
    const correct=claims[maxIdx],wrong=claims.filter((v,i)=>i!==maxIdx);
    for(let phr=0;phr<3;phr++)push({vals,construct:'maximum-period',phr,chart},['Milline väide on graafiku põhjal õige?','Vali ainus andmetega kooskõlas olev väide.','Milline järeldus on graafikult kontrollitav ja õige?'][phr]+'<div class="shape-row">'+svgChart(vals,labels,chart)+'</div>',correct,wrong,'Võrdle kõigi nelja perioodi väärtusi. Suurim arv määrab perioodi, mille tulp või punkt asub kõige kõrgemal.');
   }else if(level===2){
    const changes=[vals[1]-vals[0],vals[2]-vals[1],vals[3]-vals[2]],magnitudes=changes.map(Math.abs),maxChange=Math.max(...magnitudes);
    if(magnitudes.filter(v=>v===maxChange).length!==1)continue;
    const idx=magnitudes.indexOf(maxChange),pairs=['A ja B','B ja C','C ja D'];
    const claims=pairs.map(p=>'Suurim absoluutne muutus toimus perioodide '+p+' vahel.');
    const correct=claims[idx],wrong=claims.filter((v,i)=>i!==idx);
    wrong.push('Kõik kolm järjestikust muutust olid sama suurusega.');
    for(let phr=0;phr<3;phr++)push({vals,construct:'largest-consecutive-change',idx,phr,chart},['Milline väide kirjeldab graafiku muutusi õigesti?','Leia graafikult perioodidevaheliste muutuste kohta õige väide.','Milline väide on järjestikuste perioodide muutuste võrdlemisel õige?'][phr]+'<div class="shape-row">'+svgChart(vals,labels,chart)+'</div>',correct,wrong,'Arvuta järjestikuste perioodide muutused B−A, C−B ja D−C. Võrdle muutuste absoluutväärtusi ning leia suurim.');
   }else{
    const left=a+b,right=cc+d,relation=left>right?'suurem':left<right?'väiksem':'võrdne';
    const claims=['suurem','väiksem','võrdne'].map(r=>'Perioodide A ja B väärtuste summa on perioodide C ja D summast '+r+'.');
    const correct=claims[['suurem','väiksem','võrdne'].indexOf(relation)],wrong=claims.filter(v=>v!==correct);
    wrong.push('Perioodide A ja B väärtuste summa on '+(left+1)+'.');
    for(let phr=0;phr<3;phr++)push({vals,construct:'compare-pair-sums',relation,phr,chart},['Milline võrdlus graafiku andmete põhjal kehtib?','Võrdle perioodide A+B ja C+D koondväärtusi. Vali õige väide.','Milline väide kahe perioodipaari summade kohta on tõene?'][phr]+'<div class="shape-row">'+svgChart(vals,labels,chart)+'</div>',correct,wrong,'Liida eraldi perioodide A ja B väärtused ning perioodide C ja D väärtused. Võrdle saadud summasid.');
   }
  }
 }else if(type==='logic-statements'){
  const sets=[
   ['koerad','imetajad','loomad'],['ruudud','ristkülikud','nelinurgad'],['õunad','puuviljad','toiduained'],['õpilased','inimesed','elusolendid'],
   ['kassid','koduloomad','loomad'],['varblased','linnud','loomad'],['kolmnurgad','hulknurgad','kujundid'],['ruudud','nelinurgad','hulknurgad'],
   ['roosid','lilled','taimed'],['bussid','sõidukid','transpordivahendid'],['viiulid','keelpillid','muusikariistad'],['haiglad','asutused','organisatsioonid'],
   ['haigrud','linnud','selgroogsed'],['porrulaugud','köögiviljad','taimed'],['romaanid','raamatud','teosed'],['jalgrattad','sõidukid','transpordivahendid'],
   ['õed','tervishoiutöötajad','töötajad'],['eurod','rahaühikud','mõõtühikud'],['kuubid','ruumilised kujundid','geomeetrilised objektid'],['vaalad','imetajad','loomad'],
   ['hundid','imetajad','loomad'],
   ['rebased','imetajad','loomad'],
   ['nahkhiired','imetajad','loomad'],
   ['delfiinid','imetajad','loomad'],
   ['kotkad','linnud','selgroogsed'],
   ['pingviinid','linnud','selgroogsed'],
   ['konnad','kahepaiksed','selgroogsed'],
   ['salamandrid','kahepaiksed','selgroogsed'],
   ['maod','roomajad','selgroogsed'],
   ['kilpkonnad','roomajad','selgroogsed'],
   ['sirelid','õistaimed','taimed'],
   ['tulbid','õistaimed','taimed'],
   ['männid','okaspuud','taimed'],
   ['kuused','okaspuud','taimed'],
   ['kased','lehtpuud','taimed'],
   ['tammed','lehtpuud','taimed'],
   ['porgandid','köögiviljad','taimed'],
   ['kartulid','köögiviljad','taimed'],
   ['maasikad','marjad','taimed'],
   ['mustikad','marjad','taimed'],
   ['särgid','rõivad','esemed'],
   ['mantlid','rõivad','esemed'],
   ['saapad','jalatsid','esemed'],
   ['sandaalid','jalatsid','esemed'],
   ['pliiatsid','kirjutusvahendid','tarbeesemed'],
   ['pastakad','kirjutusvahendid','tarbeesemed'],
   ['haamrid','tööriistad','esemed'],
   ['kruvikeerajad','tööriistad','esemed'],
   ['bussid','ühissõidukid','sõidukid'],
   ['trammid','ühissõidukid','sõidukid'],
   ['kaubikud','mootorsõidukid','sõidukid'],
   ['mootorrattad','mootorsõidukid','sõidukid'],
   ['purjekad','veesõidukid','sõidukid'],
   ['parvlaevad','veesõidukid','sõidukid'],
   ['lennukid','õhusõidukid','sõidukid'],
   ['helikopterid','õhusõidukid','sõidukid'],
   ['romaanid','ilukirjandus','kirjandus'],
   ['luuletused','ilukirjandus','kirjandus'],
   ['õpikud','õppekirjandus','kirjandus'],
   ['entsüklopeediad','teatmekirjandus','kirjandus'],
   ['viiulid','keelpillid','muusikariistad'],
   ['tšellod','keelpillid','muusikariistad'],
   ['flöödid','puhkpillid','muusikariistad'],
   ['trompetid','puhkpillid','muusikariistad'],
   ['trummid','löökpillid','muusikariistad'],
   ['ksülofonid','löökpillid','muusikariistad'],
   ['sopranid','hääleliigid','hääled'],
   ['tenorid','hääleliigid','hääled'],
   ['ruudud','nelinurgad','hulknurgad'],
   ['ristkülikud','nelinurgad','hulknurgad'],
   ['võrdkülgsed kolmnurgad','kolmnurgad','hulknurgad'],
   ['täisnurksed kolmnurgad','kolmnurgad','hulknurgad'],
   ['kuubid','tahukad','ruumilised kujundid'],
   ['püramiidid','tahukad','ruumilised kujundid'],
   ['kerad','pöördkehad','ruumilised kujundid'],
   ['silindrid','pöördkehad','ruumilised kujundid'],
   ['sekundid','ajaühikud','mõõtühikud'],
   ['minutid','ajaühikud','mõõtühikud'],
   ['sentimeetrid','pikkusühikud','mõõtühikud'],
   ['kilomeetrid','pikkusühikud','mõõtühikud'],
   ['grammid','massiühikud','mõõtühikud'],
   ['kilogrammid','massiühikud','mõõtühikud'],
   ['liitrid','mahuühikud','mõõtühikud'],
   ['milliliitrid','mahuühikud','mõõtühikud'],
   ['vask','metallid','materjalid'],
   ['raud','metallid','materjalid'],
   ['graniit','kivimid','materjalid'],
   ['lubjakivi','kivimid','materjalid'],
   ['hapnik','keemilised elemendid','ained'],
   ['vesinik','keemilised elemendid','ained'],
   ['vesi','ühendid','ained'],
   ['süsinikdioksiid','ühendid','ained'],
   ['bakterid','mikroorganismid','organismid'],
   ['pärmid','mikroorganismid','organismid'],
   ['männiseemned','seemned','taimeosad'],
   ['oaseemned','seemned','taimeosad'],
   ['juured','taimeosad','taimed'],
   ['lehed','taimeosad','taimed'],
   ['rõngasussid','ussid','selgrootud'],
   ['vihmaussid','ussid','selgrootud'],
   ['ämblikud','lülijalgsed','selgrootud'],
   ['putukad','lülijalgsed','selgrootud'],
   ['mesilased','putukad','lülijalgsed'],
   ['liblikad','putukad','lülijalgsed'],
   ['krabid','vähid','lülijalgsed'],
   ['homaarid','vähid','lülijalgsed'],
   ['kassid','kiskjalised','imetajad'],
   ['koerad','kiskjalised','imetajad'],
   ['hobused','kabjalised','imetajad'],
   ['sebrad','kabjalised','imetajad']
  ];
  for(const item of ["lõvid","tiigrid","leopardid","gepardid","jaaguarid","ilvesed","puumad","hüäänid","šaakalid","hundid","rebased","koiotid","karud","jääkarud","pruunkarud","pandad","pesukarud","mägrad","saarmad","naaritsad","tuhkrud","kärbid","nugised","siilid","mutid","oravad","koprad","rotid","hiired","hamstrid","merisead","jänesed","küülikud","hirved","põdrad","põhjapõdrad","metskitsed","kitsed","lambad","veised","hobused","eeslid","sebrad","kaelkirjakud","elevandid","ninasarvikud","jõehobud","kaamelid","laamad","alpakaad","kängurud","koaalad","opossumid","delfiinid","vaalad","hülged","morsad","nahkhiired"])sets.push([item,'imetajad','loomad']);
  for(const item of ["kotkad","kullid","pistrikud","kakud","öökullid","varesed","rongad","harakad","hakid","tuvid","kajakad","tiirud","albatrossid","luiged","haned","pardid","lagled","kured","toonekured","haigurid","flamingod","pelikanid","pingviinid","jaanalinnud","emud","paabulinnud","faasanid","nurmkanad","tedred","metsised","kanad","kuked","kalkunid","vutid","papagoid","kakaduud","kanaarilinnud","pääsukesed","piiritajad","kuldnokad","rästad","leevikesed","tihased","varblased","lõokesed","rähnid","jäälinnud","käod","ööbikud"])sets.push([item,'linnud','selgroogsed']);
  for(const item of ["lõhed","forellid","haugid","ahvenad","kohad","latikad","särjed","karpkalad","linaskid","angerjad","silmud","tuurid","heeringad","räimed","kilud","tursad","lestad","hiidlestad","makrellid","sardiinid","anšoovised","tuunikalad","mõõkkalad","haid","raid","merihobud","karbid","kalad"])sets.push([item,'kalad','selgroogsed']);
  for(const item of ["mesilased","kimalased","herilased","sipelgad","liblikad","kapsaliblikad","pääsusabad","kiilid","sääsed","kärbsed","toakärbsed","äädikakärbsed","parmud","mardikad","lepatriinud","põrnikad","põrniklased","jaanimardikad","sipelgmardikad","rohutirtsud","ritsikad","kilgid","prussakad","termiidid","täid","kirbud","lehetäid","tsikaadid"])sets.push([item,'putukad','lülijalgsed']);
  for(const item of ["männid","kuused","nulud","lehised","kadakad","jugapuud","kased","tammed","vahtrad","saared","pärnad","haavad","pajud","lepad","jalakad","paplid","pöögid","kastanid","õunapuud","pirnipuud","kirsipuud","ploomipuud","aprikoosipuud","virsikupuud","pihlakad","sirelid","jasmiinid","roosid","tulbid","nartsissid","krookused","lumikellukesed","sinililled","ülased","võililled","karikakrad","rukkililled","moonid","pojengid","liiliad","iirised","orhideed","päevalilled","rapsid","herned","oad","läätsed","kartulid","tomatid","paprikad","kurgid","kõrvitsad","porgandid","peedid","kaalid","kapsad","brokolid","lillkapsad"])sets.push([item,'taimed','organismid']);
  for(const item of ["krokodillid","alligaatorid","kaimanid","gekod","iguaanid","kameeleonid","sisalikud","rästikud","nastikud","boad","püütonid"])sets.push([item,'roomajad','selgroogsed']);
for(const item of ["salamandrid","vesilikud","kärnkonnad","rohukonnad"])sets.push([item,'kahepaiksed','selgroogsed']);
for(const item of ["kaheksajalad","kalmaarid","seepiad","meduusid","meritähed","merisiilikud","vähid","krabid","homaarid","krevetid","langustid","austrid","rannakarbid","teod","nälkjad","vihmaussid","kaanid","ämblikud","tarantlid","skorpionid","lestad","puugid","sajajalgsed","tuhatjalgsed"])sets.push([item,'selgrootud','loomad']);
for(const item of ["okapid","tapirid","laisikud","sipelgaõgijad","vombatid","surikaadid","mangustid"])sets.push([item,'imetajad','loomad']);
for(const item of ["kiivitajad","kurvitsad","tutkad","põldvutid"])sets.push([item,'linnud','selgroogsed']);
for(const item of ["meriforellid","siiad","rääbised","ogalikud"])sets.push([item,'kalad','selgroogsed']);
for(const item of ["rabarberid","sparglid","artišokid","baklažaanid"])sets.push([item,'taimed','organismid']);
for(const item of ["õpetajad","arstid","hambaarstid","kirurgid","õed","ämmaemandad","proviisorid","farmatseudid","psühholoogid","psühhiaatrid","sotsiaaltöötajad","logopeedid","füsioterapeudid","tegevusterapeudid","õpetajaabid","kasvatajad","lasteaiaõpetajad","õppejõud","teadlased","keemikud","füüsikud","bioloogid","geoloogid","astronoomid","matemaatikud","statistikud","programmeerijad","arendajad","süsteemiadministraatorid","võrguadministraatorid","küberturbeanalüütikud","andmeanalüütikud","andmeteadlased","insenerid","elektriinsenerid","mehaanikainsenerid","ehitusinsenerid","arhitektid","geodeedid","elektrikud","torulukksepad","keevitajad","tislerid","puusepad","müürsepad","maalrid","katuseehitajad","autojuhid","bussijuhid","trammijuhid","rongijuhid","vedurijuhid","meremehed","piloodid","stjuardessid","kokad","pagarid","kondiitrid","lihunikud","kalurid","põllumehed","aednikud","metsamehed","loomaarstid","politseinikud","päästjad","tuletõrjujad","piirivalvurid","sõdurid","kohtunikud","advokaadid","notarid","raamatupidajad","audiitorid","pangatöötajad","müüjad","kassapidajad","klienditeenindajad","koristajad","majahoidjad","juuksurid","kosmeetikud","rätsepad","fotograafid","ajakirjanikud","toimetajad","tõlkijad","giidid","muusikud","heliloojad","näitlejad","lavastajad","kunstnikud","disainerid","treenerid","kohtunikud"])sets.push([item,'elukutsed','ametid']);
for(const item of ["jalgpall","korvpall","võrkpall","käsipall","pesapall","softball","jäähoki","maahoki","sulgpall","tennis","lauatennis","squash","sulgpall","golf","kriket","ragbi","ameerika-jalgpall","kergejõustik","maraton","sprint","kaugushüpe","kõrgushüpe","teivashüpe","kolmikhüpe","kuulitõuge","kettaheide","odavise","ujumine","vettehüpped","veepall","sünkroonujumine","sõudmine","kanuusõit","süstasõit","purjetamine","surfamine","purjelauasõit","suusatamine","mäesuusatamine","murdmaasuusatamine","suusahüpped","laskesuusatamine","lumelauasõit","iluuisutamine","kiiruisutamine","curling","bobisõit","kelgutamine","maadlus","poks","karate","judo","taekwondo","vehklemine","tõstmine","kulturism","ronimine","kaljuronimine","rattasõit","maanteerattasõit","maastikurattasõit","BMX","orienteerumine","vibulaskmine","laskesport","ratsutamine","takistussõit","triatlon"])sets.push([item,'spordialad','tegevused']);
for(const item of ["klaverid","tiibklaverid","süntesaatorid","orelid","akordionid","lõõtspillid","harmooniumid","kitarrid","basskitarrid","elektrikitarrid","akustilised-kitarrid","ukuleled","mandoliinid","bandžod","harfid","kandleid","tsitrid","lautod","balalaikad","viiulid","vioolad","tšellod","kontrabassid","erhu","vibrafonid","marimbad","ksülofonid","kellamängud","tamburiinid","kastanjetid","marakad","triangelid","gongid","taldrikud","timpanid","trummid","bongod","kongad","djembeid","bassitrummid","snare-trummid","flöödid","plokkflöödid","pikolod","oboed","klarnetid","fagotid","saksofonid","sopransaksofonid","altsaksofonid","tenorsaksofonid","baritonsaksofonid","trompetid","kornetid","tromboonid","metsasarved","tuubad","eufooniumid"])sets.push([item,'muusikariistad','instrumendid']);
for(const item of ["õunad","pirnid","banaanid","apelsinid","mandariinid","sidrunid","laimid","greibid","viinamarjad","virsikud","nektariinid","ploomid","kirsid","murelid","aprikoosid","mangod","ananassid","papaiad","kiivid","arbuusid","melonid","vaarikad","maasikad","mustikad","pohlad","jõhvikad","murakad","sõstrad","karusmarjad","datlid","viigimarjad","oliivid","mandlid","sarapuupähklid","kreeka-pähklid","india-pähklid","pistaatsiapähklid","maapähklid","päevalilleseemned","kõrvitsaseemned","seesamiseemned","kaerahelbed","riis","tatar","oder","rukis","nisu","mais","hirss","kinoa","läätsed","kikerherned","oad","herned","sojaoad","kartulid","bataadid","porgandid","peedid","redis","redised","kaalid","naerid","pastinaagid","sellerid","sibulad","küüslaugud","porrulaugud","kapsad","lillkapsad","brokolid","rooskapsad","spinatid","salatid","tomatid","kurgid","paprikad","baklažaanid","suvikõrvitsad","kõrvitsad","seened","šampinjonid","kukeseened","puravikud"])sets.push([item,'toiduained','toidud']);
for(const item of ["haamrid","vasarad","kruvikeerajad","mutrivõtmed","torutangid","näpitsad","lõiketangid","kombitangid","käsisaed","ketassaed","tikksaed","lintsaed","höövlid","peitlid","viilid","rasplid","puurid","akutrellid","lööktrellid","lihvijad","nurklihvijad","freesid","treipingid","keermelõikurid","mõõdulindid","joonlauad","nihikud","mikromeetrid","vesiloodid","loodid","nurgikud","sirklid","kompassid","labidad","kirkad","rehad","kõplad","hargid","kirved","saed","oksakäärid","hekikäärid","aiakäärid","muruniidukid","trimmerid","kettsaed","pintslid","rullid","pahtlilabidad","kellud","müürsepakellud","vuugirauad","keevitusaparaadid","jootekolvid","multimeetrid","ampermeetrid","voltmeetrid","ohmmeetrid","ostsilloskoobid","termomeetrid","baromeetrid","manomeetrid"])sets.push([item,'tööriistad','vahendid']);
for(const item of ["särgid","pluusid","T-särgid","polosärgid","kampsunid","džemprid","pusad","jakid","mantlid","parkadid","vihmamantlid","talvemantlid","kleidid","seelikud","püksid","teksad","lühikesed-püksid","retuusid","retuusid","retuusid","ülikonnad","frakid","smokingud","vestid","jakid","sokid","sukkpüksid","sukad","retuusid","aluspesud","aluspüksid","rinnahoidjad","öösärgid","pidžaamad","hommikumantlid","ujumisriided","ujumispüksid","ujumistrikood","spordiriided","dressid","dressipluusid","dressipüksid","kindad","labakindad","sõrmkindad","sallid","mütsid","nokamütsid","kübarad","kapuutsid","saapad","kingad","sandaalid","sussid","tossud","spordijalatsid","matkasaapad","kummikud"])sets.push([item,'rõivad','tekstiiltooted']);
for(const item of ["raamatukoguhoidjad","arhiivitöötajad","muuseumitöötajad","giidid","turismikorraldajad","reisikonsultandid","hotellitöötajad","administraatorid","vastuvõtutöötajad","kelnerid","baarmenid","baristad","sommeljeed","toateenijad","pesumajatöötajad","laotöötajad","komplekteerijad","logistikud","kullerid","postiljonid","pakikandjad","tolliametnikud","maksukonsultandid","juristid","prokurörid","uurijad","notarid","kohtutäiturid","lepitajad","diplomaatid","konsulid","tõlgid","viipekeeletõlgid","keeletoimetajad","korrektorid","kirjastajad","trükitehnikud","graafikud","küljendajad","veebidisainerid","kasutajakogemuse-disainerid","animaatorid","illustraatorid","skulptorid","keraamikud","klaasikunstnikud","tekstiilikunstnikud","sisearhitektid","maastikuarhitektid","linnaplaneerijad","ehitusjärelevalvajad","projektijuhid","töödejuhatajad","objektijuhid","kvaliteedijuhid","ohutusspetsialistid","keskkonnaspetsialistid","laborandid","laboritehnikud","radioloogiatehnikud","hambatehnikud","optometristid","audioloogid","dietoloogid","toitumisnõustajad","kiirabitehnikud","parameedikud","anestesioloogid","dermatoloogid","kardioloogid","neuroloogid","onkoloogid","ortopeedid","lastearstid","perearstid"])sets.push([item,'ametid','tööd']);
for(const item of ["printerid","skannerid","koopiamasinad","projektorid","monitorid","klaviatuurid","hiired","ruuterid","lülitid","modemid","serverid","tööjaamad","sülearvutid","tahvelarvutid","nutitelefonid","kõvakettad","SSD-d","mälupulgad","mälukaardid","kõlarid","mikrofonid","kõrvaklapid","veebikaamerad","digikaamerad","videokaamerad","droonid","GPS-seadmed","navigaatorid","ruuterid","tulemüürid","andurid","kontrollerid","releed","mootorid","generaatorid","trafod","inverterid","akulaadijad","akud","päikesepaneelid","tuulegeneraatorid","soojuspumbad","katlad","radiaatorid","konditsioneerid","ventilatsiooniseadmed","külmikud","sügavkülmikud","nõudepesumasinad","pesumasinad","kuivatid","tolmuimejad","õmblusmasinad","kohvimasinad","veekeetjad","rösterid","mikserid","blenderid","köögikombainid","pliidid","ahjud","mikrolaineahjud"])sets.push([item,'tehnilised_seadmed','seadmed']);
for(const item of ["alumiinium","messing","pronks","tsink","tina","nikkel","hõbe","kuld","plaatina","titaan","volfram","plii","elavhõbe","teras","malm","roostevaba-teras","vasktraat","klaas","portselan","keraamika","betoon","tellised","graniit","basalt","marmor","paekivi","liiv","kruus","savi","turvas","puit","vineer","puitlaastplaat","MDF","paber","kartong","papp","puuvill","lina","vill","siid","polüester","nailon","akrüül","viskoos","kumm","silikoon","plast","polüetüleen","polüpropüleen","PVC","polüstüreen","polükarbonaat","epoksüvaik"])sets.push([item,'materjalid','ained']);
for(const item of ["algebra","geomeetria","aritmeetika","statistika","tõenäosusteooria","matemaatiline-analüüs","füüsika","keemia","bioloogia","geograafia","geoloogia","astronoomia","informaatika","programmeerimine","andmebaasid","võrgutehnoloogia","küberturvalisus","robootika","elektroonika","mehhatroonika","automaatika","majandus","ajalugu","ühiskonnaõpetus","filosoofia","psühholoogia","sotsioloogia","pedagoogika","kasvatusteadus","lingvistika","kirjandusteadus","kunstiajalugu","muusikateooria","teoloogia","õigusteadus","politoloogia","keskkonnateadus","ökoloogia","meteoroloogia","okeanograafia"])sets.push([item,'õppeained','õppevaldkonnad']);
for(const item of ["sisevõrguadministraatorid","pilveinsenerid","tarkvaratestijad","kvaliteediinsenerid","infoturbejuhid","turbeinsenerid","intsidentide-käsitlejad","digitaalkriminalistika-eksperdid","süsteemianalüütikud","ärianalüütikud","tootejuhid","teenusejuhid","scrum-masterid","projektikoordinaatorid","andmearhitektid","pilvearhitektid","lahendusarhitektid","kasutajatoe-spetsialistid","hooldusinsenerid","automaatikainsenerid","robootikainsenerid","telekommunikatsiooniinsenerid","energiasüsteemide-insenerid","keskkonnainsenerid","veeinsenerid","transpordiinsenerid","materjaliinsenerid","protsessiinsenerid","tootmisinsenerid","metrologid","taksomeetrid","geofüüsikud","klimatoloogid","hüdroloogid","okeanoloogid","botaanikud","zooloogid","mükoloogid","mikrobioloogid","geneetikud","rakubioloogid","ökoloogid","entomoloogid","ornitoloogid","ihtüoloogid","paleontoloogid","antropoloogid","arheoloogid","etnograafid","numismaatikud","kartograafid","demograafid","kriminoloogid","politoloogid","majandusteadlased","ökonomistid","finantsanalüütikud","aktuaarid","maksuspetsialistid","personalijuhid","värbamisspetsialistid","palgaarvestajad","turundajad","reklaamijuhid","kommunikatsioonijuhid","suhtekorraldajad","müügijuhid","ostujuhid","hankespetsialistid","laojuhatajad","transpordiplaneerijad","lennujuhid","sadamakaptenid","laevamehaanikud","laevaelektrikud","rongidispetšerid","liikluskorraldajad","lennukimehaanikud","lennundustehnikud","autotehnikud","diagnostikud","keretööde-tegijad","autoremondilukksepad","rehvitehnikud","külmutusseadmete-tehnikud","liftitehnikud","kraanajuhid","ekskavaatorijuhid","buldooserijuhid","teehöövlijuhid","kaevurid","puurijad","geoloogiatehnikud","laboriinsenerid","biomeditsiiniinsenerid","meditsiinifüüsikud","proteesimeistrid","ortopeediatehnikud","kuulmistehnikud","hambaarstiassistendid","pereõed","kooliõed","vaimse-tervise-õed","hooldusõed","ämmaemandusõed"])sets.push([item,'erialad','ametid']);
const variants=level===1?[0,4]:level===2?[1,5]:[2,3];
  for(let s=0;s<sets.length;s++)for(const variant of variants)for(let phr=0;phr<3;phr++){
   const [a,b,c]=sets[s];
   const forms=[
    {prem:'Kõik '+a+' on '+b+'. Kõik '+b+' on '+c+'.',answer:'Kõik '+a+' on '+c+'.',wrong:['Mõned '+a+' ei ole '+b+'.','Mõned '+b+' ei ole '+c+'.','B- ja C-rühmal ei ole ühist elementi.'],exp:'Universaalse kuuluvuse transitiivsus: kui iga A kuulub B-sse ja iga B kuulub C-sse, siis iga A kuulub C-sse. Järeldus kehtib ka siis, kui mõni rühm on tühi; eeldused ei väida rühmade olemasolu.'},
    {prem:'Kõik A-rühma objektid kuuluvad B-rühma. Ükski B-rühma objekt ei kuulu C-rühma.',answer:'Ükski A-rühma objekt ei kuulu C-rühma.',wrong:['Mõned A-rühma objektid kuuluvad C-rühma.','Mõned C-rühma objektid kuuluvad B-rühma.','Mõned A-rühma objektid ei kuulu B-rühma.'],exp:'Kui A-rühm kuulub täielikult B-rühma ja B-rühm ei kattu C-rühmaga, siis A-rühm ei kattu samuti C-rühmaga.'},
    {prem:'Mõned '+a+' on '+b+'. Kõik '+b+' on '+c+'. Mõned '+a+' ei ole '+c+'.',answer:'Mõned '+a+' on '+c+'.',wrong:['Kõik A-rühma objektid kuuluvad C-rühma.','A- ja C-rühmal ei ole ühist elementi.','Vähemalt üks B-rühma objekt ei kuulu C-rühma.'],exp:'Osa A kuulub B-sse ja kõik B-d kuuluvad C-sse, seega mõned A kuuluvad C-sse. Teine eeldus „mõned A ei ole C” näitab, et kõik A ei kuulu tingimata C-rühma.'},
    {prem:'Ükski A-rühma objekt ei kuulu B-rühma. Kõik C-rühma objektid kuuluvad A-rühma.',answer:'Ükski C-rühma objekt ei kuulu B-rühma.',wrong:['Mõned C-rühma objektid kuuluvad B-rühma.','Mõned A-rühma objektid kuuluvad B-rühma.','Mõned C-rühma objektid ei kuulu A-rühma.'],exp:'Kui C-rühm kuulub täielikult A-rühma ja A-rühm ei kattu B-rühmaga, siis C-rühm ei kattu samuti B-rühmaga.'},
    {prem:'Väide: kõik '+a+' on '+b+'. Milline lause eitab seda väidet?',answer:'A-rühmas leidub vähemalt üks objekt, mis ei kuulu B-rühma.',wrong:['A- ja B-rühmal ei ole ühist elementi.','Kõik B-rühma objektid kuuluvad A-rühma.','Kõik A-rühma objektid kuuluvad B-rühma.'],exp:'Väite „kõik A on B” eitus on „leidub vähemalt üks A, mis ei ole B”.'},
    {prem:'Väide: mõned '+a+' on '+b+'. Milline lause eitab seda väidet?',answer:'A- ja B-rühmal ei ole ühist elementi.',wrong:['Kõik A-rühma objektid kuuluvad B-rühma.','A-rühmas leidub objekt, mis ei kuulu B-rühma.','Kõik B-rühma objektid kuuluvad A-rühma.'],exp:'Väite „mõned A on B” eitus on „ükski A ei ole B”.'}
   ][variant];
   const q=variant>=4?['Väide: '+forms.prem+' Vali selle väite täpne eitus.','Milline lause eitab väidet: '+forms.prem,'Leia väite „'+forms.prem+'” loogiliselt täpne eitus.'][phr]:['Eeldused: '+forms.prem+' Milline järeldus peab kindlasti paika?','Väidete põhjal: '+forms.prem+' Vali loogiliselt vältimatu järeldus.','Milline väide tuleneb tingimata järgmistest eeldustest? '+forms.prem][phr];
   push({sets:s,variant,phr},q,forms.answer,forms.wrong,forms.exp);
  }
 }else if(type==='matching'){
  const people=level===1?['Mari','Jaan','Kati','Peeter','Liis']:level===2?['Mari','Jaan','Kati','Peeter','Liis','Oskar']:['Mari','Jaan','Kati','Peeter','Liis','Oskar'];
  const cities=level===1?['Narva','Tartu','Tallinn','Pärnu','Viljandi']:level===2?['Narva','Tartu','Tallinn','Pärnu','Viljandi','Rakvere']:['Narva','Tartu','Tallinn','Pärnu','Viljandi','Rakvere'],perms=permutations(cities);
  for(let ai=0;ai<perms.length;ai++){
   const assignment=perms[ai],facts=[];for(let i=0;i<people.length;i++)for(let j=0;j<cities.length;j++)facts.push({person:people[i],city:cities[j],is:assignment[i]===cities[j]});
   for(let target=0;target<cities.length;target++)for(let phr=0;phr<3;phr++){
    const targetCity=cities[target],answer=people[assignment.indexOf(targetCity)],available=facts.filter(f=>!(f.is&&f.city===targetCity)),levelFacts=level===1?available.filter(f=>f.is):available;
    const valid=(sol,f)=>f.is?sol[people.indexOf(f.person)]===f.city:sol[people.indexOf(f.person)]!==f.city;
    const found=minimumConsistentClues(perms,levelFacts,sols=>sols.length===1,valid);if(!found)continue;
    let clues=[...found.clues];
    const minimumNegatives=level===1?0:level===2?2:3;
    const negatives=available.filter(f=>!f.is&&!clues.includes(f));
    while(clues.filter(f=>!f.is).length<minimumNegatives&&negatives.length)clues.push(negatives.shift());
    for(let i=clues.length-1;i>=0;i--){const trial=clues.filter((_,j)=>j!==i);if(trial.filter(f=>!f.is).length<minimumNegatives)continue;if(perms.filter(p=>trial.every(f=>valid(p,f))).length===1)clues=trial;}
    const solutionCount=perms.filter(p=>clues.every(f=>valid(p,f))).length;if(solutionCount!==1)continue;
    const clueText=clues.map(f=>f.person+(f.is?' elab ':' ei ela ')+f.city+'.');
    const question=['Kõik inimesed elavad eri linnades. Vihjed: '+clueText.join(' ')+' Kes elab linnas '+targetCity+'?','Iga inimene elab eri linnas. Antud vihjete põhjal: '+clueText.join(' ')+' Leia, kes elab linnas '+targetCity+'.','Loe tingimusi: '+clueText.join(' ')+' Millise inimese elukoht on '+targetCity+'?'][phr];
    const wrong=people.filter(p=>p!==answer),offset=(ai+target)%wrong.length;
    push({assignment,clues,target,phr,solutionCount,people,cities,minimalClueCount:clues.length,negativeClueCount:clues.filter(f=>!f.is).length},question,answer,wrong.slice(offset).concat(wrong.slice(0,offset)),'Iga vihje piirab võimalikke vastavusi. Otsi paigutust, mis täidab kõik tingimused. Süsteem kontrollib, et alles jääb täpselt üks täielik lahendus; sihtlinna elanikku ei anta vihjena otse.');
   }
  }
 }else if(type==='order'){
  const people=level===1?['Mari','Jaan','Kati','Peeter']:level===2?['Mari','Jaan','Kati','Peeter','Liis']:['Mari','Jaan','Kati','Peeter','Liis','Tõnu'],perms=permutations(people);
  const rankNames={4:['kõige vanem','teine vanuse järgi','kolmas vanuse järgi','kõige noorem'],5:['kõige vanem','teine vanuse järgi','kolmas vanuse järgi','neljas vanuse järgi','kõige noorem'],6:['kõige vanem','teine vanuse järgi','kolmas vanuse järgi','neljas vanuse järgi','viies vanuse järgi','kõige noorem']}[people.length];
  const allPairs=[];for(let i=0;i<people.length;i++)for(let j=i+1;j<people.length;j++)allPairs.push([i,j]);
  for(let pi=0;pi<perms.length;pi++)for(let rank=0;rank<people.length;rank++)for(let phr=0;phr<3;phr++){
   const order=perms[pi],answer=order[rank],facts=allPairs.map(([a,b])=>({older:order[a],younger:order[b]})).filter(f=>f.older===answer||f.younger===answer),valid=(sol,f)=>sol.indexOf(f.older)<sol.indexOf(f.younger);
   const found=minimumConsistentClues(perms,facts,sols=>new Set(sols.map(p=>p[rank])).size===1,valid);if(!found)continue;
   const pairs=found.clues.map(f=>[f.older,f.younger]),possible=new Set(found.solutions.map(p=>p[rank]));if(possible.size!==1||!possible.has(answer))continue;
   const clueText=pairs.map(([older,younger])=>older+' on vanem kui '+younger+'.'),wrong=people.filter(p=>p!==answer).slice(0,3);
   const question=['Vanuste võrdlus: '+clueText.join(' ')+' Kes on '+rankNames[rank]+'?','Antud võrdlused: '+clueText.join(' ')+' Milline inimene on '+rankNames[rank]+'?','Järelda tingimustest: '+clueText.join(' ')+' Leia, kes on '+rankNames[rank]+'.'][phr];
   push({order,rank,phr,edges:pairs,minimalClueCount:pairs.length,remainingTargetCandidates:possible.size},question,answer,wrong,'Tõlgenda võrdlusi suunatud seostena. Need määravad küsitud koha, kuid ei esita kogu järjestust ette. Süsteem kontrollib, et küsitud kohal saab olla ainult üks inimene.');
  }
 
 }
 const result=[...new Map(out.map(x=>[JSON.stringify([x.question,x.answer,[...x.choices].sort()]),x])).values()];CANDIDATE_CACHE.set(cacheKey,result);return result;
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
 const all=candidates(type,actualLevel),journal=data.advancedGeneratorJournal||(data.advancedGeneratorJournal=[]),used=new Set([...journal.flatMap(x=>[x.hash,x.semanticHash].filter(Boolean)),...(data.diagnosticReservedHashes||[])]);
 const signatures=x=>({paramHash:hash(JSON.stringify(x.params)),semanticHash:hash(JSON.stringify([x.question,String(x.answer),x.choices.map(String).sort()]))});
 const available=shuffle(all.filter(x=>{const h=signatures(x);return !used.has(h.paramHash)&&!used.has(h.semanticHash);}));
 const difficultyOrder=difficultyRanks(all);const rankByItem=new Map(difficultyOrder.map((row,index)=>[row.item,index]));available.sort((a,b)=>rankByItem.get(a)-rankByItem.get(b));
 if(!available.length)throw Error('PARAMETER_SPACE_EXHAUSTED:'+type);
 const raw=available[0],{paramHash:h,semanticHash}=signatures(raw),values=shuffle([raw.answer,...raw.choices]);
 const state=data.advancedPositionState||(data.advancedPositionState={bag:[],counts:[0,0,0,0]});
 if(!state.bag.length)state.bag=shuffle([0,1,2,3]);
 const pos=state.bag.pop(),answer=String(raw.answer),options=values.filter(x=>String(x)!==answer);options.splice(pos,0,answer);
 state.counts[pos]=(state.counts[pos]||0)+1;journal.push({hash:h,semanticHash,type,level:raw.level,issuedAt:new Date().toISOString()});
 const difficulty=difficultyRanks(all).findIndex(row=>row.item===raw);
 return {...raw,id:'adv-'+h+'-'+journal.length,hash:h,paramHash:h,semanticHash,options:options.map(value=>({value:String(value),label:String(value)})),correctPosition:pos,difficulty:{score:difficultyRanks(all)[difficulty]?.score??50,rank:difficulty+1,total:all.length}};
}
function explainDistractor(item,selected){
 const p=item.params||{},v=String(selected),eq=x=>Math.abs(Number(v)-Number(x))<1e-10,fracEq=(n,d)=>eq(frac(n,d));
 const note=(kind,detail)=>'Tõenäoline viga ('+kind+'): '+detail+' Õige vastus: '+item.answer+'.';
 if(item.type==='probability'){
  const r=+p.red,b=+p.blue,n=r+b;
  if(p.kind==='single-draw')return fracEq(b,n)?note('värvide segiajamine','Arvutasid siniste, mitte punaste kuulide tõenäosuse.'):note('soodsad juhud','Jaga punaste kuulide arv '+r+' kõigi kuulide arvuga '+n+'.');
  if(p.kind==='two-red-no-replacement')return fracEq(r*r,n*n)?note('tagasipanek','Arvutasid, nagu kuul pandaks pärast esimest võtmist tagasi.'):note('tinglik tõenäosus','Teisel võttel on punase tõenäosus '+(r-1)+'/'+(n-1)+', sest kuuli tagasi ei panda.');
  if(p.kind==='three-draw-at-least-one-red'){const choose=(x,k)=>{if(k<0||k>x)return 0;let z=1;for(let i=1;i<=k;i++)z=z*(x-i+1)/i;return Math.round(z);},all=choose(n,3),none=choose(b,3);return fracEq(none,all)?note('vastandsündmus','Leidsid kõigi siniste kuulide tõenäosuse. Lahuta see ühest, sest küsitakse vähemalt üht punast.'):fracEq(choose(r,3),all)?note('liiga kitsas sündmus','Arvestasid ainult kolme punase kuuli juhtumit. Arvesse lähevad ka segakombinatsioonid.'):note('kombinatsioonid','Kasuta 1 − C('+b+',3)/C('+n+',3), sest otsitakse vähemalt üht punast.');}
 }
 if(item.type==='dice-probability'){
  const n=+p.sides;
  if(p.kind==='one-die-greater-than'){const t=+p.threshold;return fracEq(t,n)?note('piirväärtus','Arvestasid ka tulemuse '+t+'. Tingimus on rangelt suurem.'):note('soodsate tahkude arv','Loenda tulemused '+(t+1)+' kuni '+n+' ja jaga '+n+'-ga.');}
  if(p.kind==='two-dice-exact-sum')return note('valimi suurus','Kahe täringu korral on '+n+'²='+n*n+' järjestatud paari. Loenda paarid, mille summa on '+p.target+'.');
  if(p.kind==='two-dice-intersection'){return note('kahe tingimuse ühisosa','Kontrolli iga järjestatud paari (a,b): (a+b) peab jaguma '+p.divisor+'-ga JA vähemalt üks väärtus peab olema ≥ '+p.threshold+'. Ära liida tingimuste tõenäosusi; loenda nende ühisosa.');}
 }
 if(item.type==='divisibility'){
  if(p.kind==='divisibility-test')return note('jaguvuse tunnus','Kontrolli jääki või jaguvuse tunnust arvu '+p.n+' jagamisel '+p.d+'-ga.');
  if(p.kind==='gcd')return note('suurim ühistegur','Leia suurim arv, mis jagab mõlemad arvud jäägita; ära aja seda segi korrutise või vähima ühiskordsega.');
  if(p.kind==='lcm')return note('vähim ühiskordne','Leia väikseim positiivne arv, mis jagub mõlema arvuga; KÜT ja VÜK ei ole sama.');
  return note('jäägitingimused','Vastus peab korraga täitma x mod '+p.m+' = '+p.r+' ja x mod '+p.n+' = '+p.s+', olles vähemalt '+p.floor+'.');
 }
 if(item.type==='data-graph'){
  const labels=['I','II','III','IV'],i=+p.idx;
  if(p.kind==='single-series-read')return note('graafiku skaala','Loe perioodi '+labels[i]+' tulba kõrgus ja korruta see telje skaalaga ×10.');
  if(p.kind==='two-series-change-difference'){const dx=p.x[i+1]-p.x[i],dy=p.y[i+1]-p.y[i];return note('muutuste võrdlemine','Arvuta mõlema joone muutus ('+dx+' ja '+dy+'), seejärel leia nende vahe ja korruta 100-ga.');}
  if(p.kind==='approximate-share'){const total=p.vals.reduce((a,b)=>a+b,0);return note('osa tervikust','Jaga perioodi '+labels[i]+' väärtus '+p.vals[i]+' summaga '+total+' ja korruta sajaga; ümarda lähima viie protsendipunktini.');}
 }
 if(item.type==='ligikaudu'){
  const interval=p.keyInterval||[],truth=Number(p.trueValue);
  return note('ligikaudne graafikulugemine','Tegelik väärtus '+truth+' peab jääma võtmevahemikku '+interval[0]+'–'+interval[1]+'. Kontrolli telje skaalat ja ära vali naabervahemikku.');
 }
 if(item.type==='graph-assertion'){
  const a=p.vals||[],names=['A','B','C','D'];
  if(p.construct==='maximum-period')return note('suurima väärtuse leidmine','Võrdle väärtusi '+a.join(', ')+'. Suurim on perioodil '+names[a.indexOf(Math.max(...a))]+'.');
  if(p.construct==='largest-consecutive-change'){const d=a.slice(1).map((x,i)=>x-a[i]);return note('muutuse ja taseme segiajamine','Järjestikused muutused on '+d.join(', ')+'. Võrdle nende absoluutväärtusi.');}
  return note('paarissummade võrdlemine','Arvuta A+B = '+(a[0]+a[1])+' ja C+D = '+(a[2]+a[3])+'.');
 }
 if(item.type==='logic-statements'){
  const explanations=['Kui kõik A kuuluvad B-sse ja kõik B kuuluvad C-sse, siis kõik A kuuluvad C-sse. Ära järelda rühma olemasolu.','Kui A kuulub B-sse ja B ei kattu C-ga, siis A ei kattu C-ga.','Mõned A on B ja kõik B on C, seega mõned A on C. „Mõned” ei tähenda „kõik”.','Kui C kuulub A-sse ja A ei kattu B-ga, siis C ei kattu B-ga.','„Kõik A on B” eitus: leidub vähemalt üks A, mis ei ole B.','„Mõned A on B” eitus: ükski A ei ole B.'];
  return note('hulkade loogika',explanations[+p.variant]||'Kontrolli, kas väide räägib kõigist või vähemalt ühest objektist.');
 }
 if(item.type==='matching'||item.type==='order')return note('tingimuste koondamine','Kontrolli iga vihjet ning välista kõik paigutused, mis rikuvad kasvõi üht tingimust.');
 return 'Valitud vastus ei sobi. '+(item.explanation||'Kontrolli arvutust või loogilist seost.');
}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return(h>>>0).toString(16).padStart(8,'0');}
const TYPES=['divisibility','probability','dice-probability','grid-area','data-graph','ligikaudu','graph-assertion','logic-statements','matching','order'];
const providerApi={TYPES,candidates,generate,hash,explainDistractor,difficultyFeatures,difficultyRanks};
if(typeof module==='object'&&module.exports)module.exports=providerApi;
if(typeof globalThis!=='undefined')globalThis.TUAdvancedGenerator=providerApi;
})();