/* Wave 3 — Math package C: quadratics, powers/roots, compound interest and age systems. */
(function(root){
'use strict';
const TYPES=['quadratic-equation','powers-roots','compound-interest','age-system'],CACHE=new Map();
const fmt=n=>String(Number(n.toFixed(3)));
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const frac=(n,d)=>{const g=gcd(n,d)||1;return [n/g,d/g];};
const make=(type,level,params,question,answer,wrong,explanation)=>({type,level,params,question,answer:String(answer),choices:[...new Set(wrong.map(String).filter(x=>x!==String(answer)))].slice(0,3),explanation,skill:type,visual:'none'});
function candidates(type,level){
 const key=type+':'+level;if(CACHE.has(key))return CACHE.get(key);
 if(!TYPES.includes(type)||![1,2,3].includes(level))throw Error('UNKNOWN_ALGEBRA_C_FAMILY:'+key);
 const out=[],push=q=>{if(q.choices.length===3&&new Set([q.answer,...q.choices]).size===4)out.push(q);};
 if(type==='quadratic-equation'){
  outer:for(let r1=-30;r1<=30;r1++)for(let r2=-30;r2<=30;r2++){
   if(r1===r2||r1===0&&r2===0)continue;
   const a=1+(Math.abs(r1)+Math.abs(r2))%4,b=-(r1+r2)*a,c=r1*r2*a,D=b*b-4*a*c,roots=[Math.min(r1,r2),Math.max(r1,r2)],p={a,b,c,discriminant:D,roots};
   let answer,wrong,question,explanation,kind;
   if(level===1){kind='factor-roots';answer=roots.join('; ');wrong=[[roots[0]+1,roots[1]+1].join('; '),[roots[0],roots[1]+1].join('; '),[roots[0]-1,roots[1]-1].join('; ')];question='Leia võrrandi '+a+'x² '+(b<0?'− '+Math.abs(b):'+ '+b)+'x '+(c<0?'− '+Math.abs(c):'+ '+c)+' = 0 juured.';explanation='Vieta seoste järgi juurte summa on '+(-b/a)+' ja korrutis '+(c/a)+'. Lahendid on '+answer+'.';}
   else if(level===2){kind='discriminant';answer=String(D);wrong=[D+4,D-4,Math.abs(b)+Math.abs(c)].map(String);question='Leia võrrandi '+a+'x² '+(b<0?'− '+Math.abs(b):'+ '+b)+'x '+(c<0?'− '+Math.abs(c):'+ '+c)+' = 0 diskriminant.';explanation='D = b² − 4ac = '+b+'² − 4·'+a+'·'+c+' = '+D+'.';}
   else {kind='coefficients-from-roots';answer=a+'x² '+(b<0?'− '+Math.abs(b):'+ '+b)+'x '+(c<0?'− '+Math.abs(c):'+ '+c)+' = 0';wrong=[a+'x² '+(-b<0?'− '+Math.abs(-b):'+ '+(-b))+'x + '+c+' = 0',a+'x² '+(b<0?'+ ':'− ')+Math.abs(b)+'x '+(c<0?'− ':'+ ')+Math.abs(c)+' = 0',(a+1)+'x² '+(b<0?'− ':'+ ')+Math.abs(b)+'x '+(c<0?'− ':'+ ')+Math.abs(c)+' = 0'];question='Milline ruutvõrrand on juurtega '+roots[0]+' ja '+roots[1]+'?';explanation='Vieta järgi x₁+x₂ = '+(r1+r2)+' ja x₁x₂ = '+(r1*r2)+'. Võrrand on '+answer+'.';}
   push(make(type,level,p,question,answer,wrong,explanation));if(out.length>=1500)break outer;
  }
 }else if(type==='powers-roots'){
  outer:for(let base=2;base<=30;base++)for(let exponent=2;exponent<=8;exponent++)for(let factor=2;factor<=15;factor++){
   const value=base**exponent,p={base,exponent,factor,value};
   let answer,wrong,question,explanation,kind;
   if(level===1){kind='integer-root';const n=base*factor;answer=String(n);wrong=[String(n+base),String(n-factor),String(base**2)].filter(x=>x!==answer);question='Leia ruutjuur arvust '+(n*n)+'.';explanation='√'+(n*n)+' = '+n+', sest '+n+'² = '+(n*n)+'.';}
   else if(level===2){kind='power-product';answer=String(base**exponent*factor);wrong=[String(base**(exponent+1)*factor),String(base**exponent+factor),String(base**(exponent-1)*factor)].filter(x=>x!==answer);question='Lihtsusta avaldis '+base+'^'+exponent+' · '+factor+'.';explanation='Arvuta aste esmalt: '+base+'^'+exponent+' = '+value+'. Korruta '+factor+'-ga: '+answer+'.';}
   else {kind='root-power';const n=base*factor;answer=String(n**2);wrong=[String(n),String(n**3),String((n+1)**2)];question='Leia väärtus: (√'+(n*n)+')².';explanation='Ruutjuur ja ruutu tõstmine tühistavad teineteist: (√'+(n*n)+')² = '+n+'² = '+answer+'.';}
   push(make(type,level,p,question,answer,wrong,explanation));if(out.length>=1500)break outer;
  }
 }else if(type==='compound-interest'){
  outer:for(let principal=100;principal<=5000;principal+=10)for(let rate=2;rate<=15;rate++)for(let years=2;years<=3;years++){
   const p={principal,rate,years},compound=principal*(1+rate/100)**years,simple=principal*(1+rate*years/100);
   let answer,wrong,question,explanation,kind;
   if(level===1){kind='simple-two-periods';answer=fmt(simple);wrong=[fmt(principal*(1+rate/100)),fmt(principal*(1+rate/100)**2),fmt(principal+rate*years)];question='Hoiusele '+principal+' € lisandub lihtintress '+rate+'% aastas. Leia summa '+years+' aasta pärast.';explanation='Lihtintress arvutatakse algsummalt: '+principal+' × (1 + '+rate+'% × '+years+') = '+answer+' €.';}
   else if(level===2){kind='compound-two-three-periods';answer=fmt(compound);wrong=[fmt(simple),fmt(principal*(1+rate/100*years)),fmt(principal*(1+rate*years/100)**2)];question='Hoiusele '+principal+' € lisandub liitintress '+rate+'% aastas. Intress kapitaliseeritakse kord aastas. Leia summa '+years+' aasta pärast.';explanation='Liitintress: '+principal+' × (1 + '+rate+'/100)^'+years+' = '+answer+' €.';}
   else {kind='compare-interest';answer=fmt(compound-simple);wrong=[fmt(simple-compound),fmt(compound),fmt((compound-simple)/principal*100)];question='Kui palju suurem on liitintressiga lõppsumma kui lihtintressiga, kui algsumma on '+principal+' €, aastaintress '+rate+'% ja periood '+years+' aastat?';explanation='Liitintressiga '+fmt(compound)+' € − lihtintressiga '+fmt(simple)+' € = '+answer+' €.';}
   push(make(type,level,p,question,answer,wrong,explanation));if(out.length>=1500)break outer;
  }
 }else if(type==='age-system'){
  outer:for(let younger=5;younger<=40;younger++)for(let gap=2;gap<=25;gap++)for(let years=1;years<=12;years++){
   const older=younger+gap,p={younger,older,gap,years};
   let answer,wrong,question,explanation,kind;
   if(level===1){kind='current-age';answer=String(older);wrong=[String(younger),String(older+years),String(younger+years)];question='Noorem inimene on '+younger+'-aastane. Vanem on temast '+gap+' aastat vanem. Kui vana on vanem inimene?';explanation='Vanema vanus = '+younger+' + '+gap+' = '+older+' aastat.';}
   else if(level===2){kind='future-age-sum';answer=String(younger+years+older+years);wrong=[String(younger+older),String(younger+older+years),String(younger+years+older)];question='Praegu on noorem '+younger+'- ja vanem '+older+'-aastane. Kui suur on nende vanuste summa '+years+' aasta pärast?';explanation='Mõlemad vananevad '+years+' aastat: ('+younger+' + '+years+') + ('+older+' + '+years+') = '+answer+'.';}
   else {kind='age-equation';const x=younger+years,y=older+years;answer=String(x);wrong=[String(y),String(x+gap),String(x-years)];question='Praegu on vanem inimene '+gap+' aastat nooremast vanem. '+years+' aasta pärast on nende vanuste summa '+(x+y)+'. Kui vana on praegu noorem inimene?';explanation='Olgu noorema praegune vanus x. Siis (x + '+years+') + (x + '+gap+' + '+years+') = '+(x+y)+'. Seega x = '+younger+'.';}
   push(make(type,level,p,question,answer,wrong,explanation));if(out.length>=1500)break outer;
  }
 }
 if(out.length<1500)throw Error('INSUFFICIENT_SEMANTIC_CAPACITY:'+type+':'+level+':'+out.length);
 const seen=new Set(),unique=[];for(const q of out){const sig=JSON.stringify([q.params,q.answer,q.choices.slice().sort()]);if(!seen.has(sig)){seen.add(sig);unique.push(q);}}
 if(unique.length<1500)throw Error('SEMANTIC_CAPACITY_BELOW_TARGET:'+type+':'+level+':'+unique.length);
 const pool=unique.slice(0,1500);CACHE.set(key,pool);return pool;
}
function difficultyFeatures(q){const p=q.params||{},nums=Object.values(p).filter(v=>typeof v==='number').map(Math.abs),mag=nums.length?nums.reduce((s,n)=>s+Math.log1p(n),0)/nums.length:0,a=Number(q.answer),d=q.choices.map(Number).filter(Number.isFinite),gap=d.length?Math.min(...d.map(x=>Math.abs(x-a)/(1+Math.abs(a)))):.5;return {magnitude:mag,proximity:1/(1+gap),steps:q.level,raw:.35*mag+.35/(1+gap)+.30*q.level};}
const rankCache=new WeakMap();function difficultyRanks(pool){if(rankCache.has(pool))return rankCache.get(pool);const sorted=pool.map((item,index)=>({item,index,raw:difficultyFeatures(item).raw})).sort((a,b)=>a.raw-b.raw);const out=sorted.map((x,i)=>({...x,rank:i+1,score:Math.round(i*100/(sorted.length-1))}));rankCache.set(pool,out);return out;}
function hash(v){const s=typeof v==='string'?v:JSON.stringify(v);let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return(h>>>0).toString(16).padStart(8,'0');}
function generate(data,{type,level=1,random=Math.random}={}){const pool=candidates(type,level),journal=data.wave3MathCJournal||(data.wave3MathCJournal=[]),used=new Set(journal.filter(x=>x.type===type&&x.level===level).map(x=>x.semanticHash)),sig=q=>hash([type,q.params,q.answer,q.choices.slice().sort()]),available=pool.filter(q=>!used.has(sig(q)));if(!available.length)throw Error('PARAMETER_SPACE_EXHAUSTED:'+type);const ranked=difficultyRanks(pool),rank=new Map(ranked.map((x,i)=>[x.item,i]));available.sort((a,b)=>rank.get(a)-rank.get(b));const raw=available[0],semanticHash=sig(raw),opts=[raw.answer,...raw.choices],pos=Math.floor(random()*4);opts.splice(0,1);opts.splice(pos,0,raw.answer);journal.push({type,level,semanticHash});const row=ranked.find(x=>x.item===raw);return {...raw,id:'w3mc-'+semanticHash+'-'+journal.length,semanticHash,hash:hash([type,raw.params]),correctPosition:pos,options:opts.map(value=>({value,label:value})),difficulty:{score:row.score,rank:row.rank,total:pool.length}};}
const api={TYPES,LEVELS:[1,2,3],candidates,generate,hash,difficultyFeatures,difficultyRanks,capacity:(type,level)=>({type,level,raw:candidates(type,level).length,unique:candidates(type,level).length})};
if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.TUMathPackageC=api;
})(typeof globalThis!=='undefined'?globalThis:null);
