/* Wave 3 — Math package B: fractions, equations, powers and inequalities. */
(function(root){
'use strict';
const TYPES=['fraction-operations','linear-equations','power-laws','linear-inequalities'],CACHE=new Map();
const fmt=n=>Number.isInteger(n)?String(n):String(Number(n.toFixed(3)));
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const frac=(n,d)=>{const g=gcd(n,d)||1;return [n/g,d/g];};
const make=(type,level,params,question,answer,wrong,explanation)=>({type,level,params,question,answer:String(answer),choices:wrong.map(String),explanation,skill:type,visual:'none'});
const unique=(answer,values)=>{const out=[];for(const x of values.map(String))if(x!==String(answer)&&!out.includes(x))out.push(x);let n=1;while(out.length<3){const x=String(Number(answer)+n++);if(x!==String(answer)&&!out.includes(x))out.push(x);}return out.slice(0,3);};
const WORDS={
'fraction-operations':['Arvuta: ','Leia avaldise väärtus: ','Milline on tulemus? '],
'linear-equations':['Lahenda võrrand: ','Leia tundmatu: ','Määra võrrandi lahend: '],
'power-laws':['Arvuta ja lihtsusta: ','Leia avaldise väärtus: ','Milline on tulemus? '],
'linear-inequalities':['Lahenda võrratus: ','Leia kõik sobivad x väärtused: ','Määra x tingimus: ']};
function candidates(type,level){
 const key=type+':'+level;if(CACHE.has(key))return CACHE.get(key);
 if(!TYPES.includes(type)||![1,2,3].includes(level))throw Error('UNKNOWN_ALGEBRA_FAMILY:'+key);
 let rows=[];
 if(type==='fraction-operations'){
  if(level===1){
   for(let b=2;b<=16&&rows.length<1500;b++)for(let a=1;a<b&&rows.length<1500;a++)for(let n=1;n<=30&&rows.length<1500;n++){const whole=b*n,ans=a*n;rows.push({p:{kind:'fraction-of-whole',a,b,whole},expr:a+'/'+b+' osa arvust '+whole,ans,wrong:[whole/a,whole-ans,ans+a]});}
  }else if(level===2){
   for(let b=2;b<=11;b++)for(let a=1;a<b;a++)for(let n=1;n<=30&&rows.length<1500;n++){const part=a*n,ans=b*n;rows.push({p:{kind:'recover-whole',a,b,part},expr:'Kui '+a+'/'+b+' arvust on '+part+', leia tervik',ans,wrong:[part/a,part*b,ans-a]});}
  }else{
   for(let b=2;b<=10;b++)for(let a=1;a<b;a++)for(let d=2;d<=10;d++)for(let c=1;c<d&&rows.length<1500;c++)for(let n=1;n<=20&&rows.length<1500;n++){const whole=b*d*n,inner=c*whole/d,ans=a*inner/b;rows.push({p:{kind:'nested-fractions',a,b,c,d,whole},expr:a+'/'+b+' arvust '+c+'/'+d+' arvust '+whole,ans,wrong:[a*c*whole/(b*d*d),c*whole/d,ans+a]});}
  }
 }else if(type==='linear-equations'){
  if(level===1){for(let a=1;a<=30;a++)for(let x=1;x<=50;x++){const b=a+x;rows.push({p:{kind:'one-step',a,b},expr:'x + '+a+' = '+b,ans:x,wrong:[b+a,b-a,a-b]});}}
  else if(level===2){for(let a=2;a<=16;a++)for(let b=1;b<=10;b++)for(let x=1;x<=10;x++){const c=a*x+b;rows.push({p:{kind:'two-step',a,b,c},expr:a+'x + '+b+' = '+c,ans:x,wrong:[(c+b)/a,c-b,c/a]});}}
  else{for(let a=2;a<=11;a++)for(let c=1;c<=10;c++)if(a!==c)for(let b=1;b<=10;b++)for(let x=1;x<=10;x++){const d=(a-c)*x+a*b;rows.push({p:{kind:'both-sides',a,b,c,d},expr:a+'(x + '+b+') = '+c+'x + '+d,ans:x,wrong:[(d-a*b)/(a+c),(d+a*b)/(a-c),x+1]});}}
 }else if(type==='power-laws'){
  if(level===1){for(let a=2;a<=51;a++)for(let b=1;b<=30;b++){rows.push({p:{kind:'square-plus',a,b},expr:a+'² + '+b,ans:a*a+b,wrong:[a*(a+b),a*a-b,(a+b)*(a+b)]});}}
  else if(level===2){for(let a=2;a<=5;a++)for(let m=1;m<=5;m++)for(let n=1;n<=5;n++)for(let c=1;c<=15;c++){rows.push({p:{kind:'product-powers',a,m,n,c},expr:c+' × '+a+'^'+m+' × '+a+'^'+n,ans:c*a**(m+n),wrong:[c*a**(m*n),c*a**Math.abs(m-n),c*(a**m+a**n)]});}}
  else{for(let a=2;a<=5;a++)for(let m=2;m<=4;m++)for(let n=2;n<=4;n++)for(let k=1;k<=3;k++)for(let c=1;c<=15;c++){const exp=m*n-k;if(exp>=1)rows.push({p:{kind:'power-of-power-quotient',a,m,n,k,c},expr:c+' × ('+a+'^'+m+')^'+n+' ÷ '+a+'^'+k,ans:c*a**exp,wrong:[c*a**(m+n-k),c*a**(m*n+k),c*a**(m*n)]});}}
 }else{
  if(level===1){for(let a=1;a<=25;a++)for(let k=1;k<=60;k++){rows.push({p:{kind:'shifted-strict',a,k},expr:'x + '+a+' < '+(a+k),ans:'x < '+k,wrong:['x > '+k,'x < '+(k+1),'x ≤ '+k]});}}
  else if(level===2){for(let a=1;a<=10;a++)for(let b=1;b<=10;b++)for(let k=1;k<=15;k++){rows.push({p:{kind:'scaled-inclusive',a,b,k},expr:a+'x + '+b+' ≥ '+(a*k+b),ans:'x ≥ '+k,wrong:['x ≤ '+k,'x > '+k,'x ≥ '+(k+1)]});}}
  else{for(let lo=1;lo<=10;lo++)for(let width=2;width<=6;width++)for(let b=1;b<=10;b++)for(let scale=1;scale<=3;scale++){const hi=lo+width;rows.push({p:{kind:'compound-interval',lo,hi,b,scale},expr:lo+' < '+scale+'x + '+b+' ≤ '+(scale*hi+b),ans:fmt((lo-b)/scale)+' < x ≤ '+hi,wrong:['x < '+hi,'x ≥ '+lo,'x ≤ '+hi]});}}
 }
 rows=rows.slice(0,1500);
 const out=[];for(const r of rows){const answer=String(r.ans),choices=type==='linear-inequalities'?r.wrong:unique(answer,r.wrong);for(let phr=0;phr<3;phr++)out.push(make(type,level,{...r.p,phr},WORDS[type][phr]+r.expr,answer,choices,'Näita vahearvutused. Rakenda tehete järjekorda ning tee võrrandi või võrratuse mõlemale poolele sama pöördtehe.'));}
 const uniqueRows=[...new Map(out.map(x=>[JSON.stringify([x.params,x.question,x.answer,x.choices]),x])).values()];CACHE.set(key,uniqueRows);return uniqueRows;
}
const semanticParams=(type,p)=>{const x={...p};delete x.phr;return x;};
function capacity(type,level){const p=candidates(type,level),s=new Set(p.map(x=>JSON.stringify(semanticParams(type,x.params))));return {type,level,total:p.length,unique:s.size,semanticTasks:s.size};}
function difficultyFeatures(item){const k=item.params.kind;return {operations:k==='nested-fractions'||k==='both-sides'||k==='power-of-power-quotient'||k==='compound-interval'?3:k==='recover-whole'||k==='two-step'||k==='product-powers'||k==='scaled-inclusive'?2:1};}
function difficultyRanks(pool){return pool.map((item,index)=>({index,score:difficultyFeatures(item).operations})).sort((a,b)=>a.score-b.score);}
function explainDistractor(item,selected){
 const p=item.params||{},v=String(selected),note=(kind,detail)=>'Tõenäoline viga ('+kind+'): '+detail+' Õige vastus: '+item.answer+'.';
 if(item.type==='fraction-operations'){
  if(p.kind==='fraction-of-whole')return note('murru osa','Korruta tervik lugejaga ja jaga nimetajaga: '+p.whole+' × '+p.a+' ÷ '+p.b+'.');
  if(p.kind==='recover-whole')return note('osa ja terviku pööramine','Kui '+p.a+'/'+p.b+' tervikust annab '+p.part+', siis tervik = '+p.part+' × '+p.b+' ÷ '+p.a+'.');
  return note('järjestikused murrud','Arvuta esmalt sisemine osa '+p.c+'/'+p.d+' arvust '+p.whole+', seejärel võta sellest '+p.a+'/'+p.b+'.');
 }
 if(item.type==='linear-equations'){
  if(p.kind==='one-step')return note('pöördtehe','Vii liidetav teisele poole lahutades: x = '+p.b+' − '+p.a+'.');
  if(p.kind==='two-step')return note('tehete järjekord','Lahuta esmalt '+p.b+' mõlemalt poolelt, seejärel jaga kordajaga '+p.a+'.');
  return note('muutuja mõlemal pool','Ava sulud, vii x-liikmed ühele poole ja arvud teisele poole. Ära liida kordajaid märki kontrollimata.');
 }
 if(item.type==='power-laws'){
  if(p.kind==='square-plus')return note('ruut ja tehete järjekord','Arvuta esmalt '+p.a+' × '+p.a+', seejärel liida '+p.b+'.');
  if(p.kind==='product-powers')return note('astmete korrutamine','Sama aluse astmete korrutamisel liida astendajad: '+p.m+' + '+p.n+'.');
  return note('astme astendamine ja jagamine','Arvuta esmalt astendajate korrutis '+p.m+' × '+p.n+', seejärel lahuta jagatava astendaja '+p.k+'.');
 }
 if(item.type==='linear-inequalities'){
  if(p.kind==='shifted-strict')return note('range võrratus','Lahuta '+p.a+' mõlemalt poolelt. Märk jääb samaks, sest jagad ega korruta negatiivse arvuga.');
  if(p.kind==='scaled-inclusive')return note('kordaja ja piir','Lahuta '+p.b+' ning jaga positiivse kordajaga '+p.a+'. Säilita ≥ märk.');
  return note('kahepoolne võrratus','Tee mõlemale poolele sama pöördtehe ja jaga positiivse arvuga '+p.scale+'. Alumine piir jääb range, ülemine piir kaasav.');
 }
 return note('arvutus','Kontrolli tehtemärke ja võrrandi teisendamise järjekorda.');
}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return(h>>>0).toString(16).padStart(8,'0');}
function generate(data,{type,level=1,random=Math.random}={}){const L=level===0?1+Math.floor(random()*3):level,p=candidates(type,L);if(!p.length)throw Error('EMPTY_ALGEBRA_POOL:'+type+':'+L);const raw=p[Math.floor(random()*p.length)],opts=[raw.answer,...raw.choices],pos=Math.floor(random()*4),other=opts.filter(x=>x!==raw.answer);other.splice(pos,0,raw.answer);const semanticHash=hash(JSON.stringify([type,semanticParams(type,raw.params),raw.answer]));return {...raw,id:'alg-'+semanticHash,hash:semanticHash,semanticHash,correctPosition:pos,options:other.map(value=>({value,label:value})),skill:type,difficulty:{score:difficultyFeatures(raw).operations,rank:1,total:p.length}};}
const api={TYPES,candidates,capacity,generate,hash,semanticParams,difficultyFeatures,difficultyRanks,explainDistractor};
if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.TUAlgebraPackageB=api;
})(typeof globalThis!=='undefined'?globalThis:null);
