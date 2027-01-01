/* Wave 3 — Data package C: contingency tables, missing values, index series and map reading. */
(function(root){
'use strict';
const TYPES=['conditional-share','table-missing','index-numbers','map-reading'],LEVELS=[1,2,3],CACHE=new Map();
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const svg=(body,label)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 260" role="img" aria-label="'+esc(label)+'" style="width:100%;max-width:640px;height:auto;background:#fff;border:1px solid #dce6f2;border-radius:12px">'+body+'</svg>';
const tx=(x,y,s,size=13,anchor='middle')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="'+anchor+'" fill="#24364b" font-family="Arial,sans-serif">'+esc(s)+'</text>';
const ln=(x1,y1,x2,y2)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="#aab8c8"/>';
const rect=(x,y,w,h,fill='#dceaff')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+fill+'" stroke="#6b88ad"/>';
const fmt=n=>String(Number(n.toFixed(2)));
function tableSvg(rows,headers=['Jah','Ei','Kokku'],rowNames=['A','B']){let s=tx(215,24,headers[0])+tx(355,24,headers[1])+tx(500,24,headers[2]);rows.forEach((r,i)=>{const y=55+i*58;s+=tx(45,y+25,rowNames[i],13,'start');r.forEach((v,j)=>{s+=rect(120+j*140,y,125,44,j===2?'#e8eef5':'#e4f0ff')+tx(182+j*140,y+27,String(v));});});return svg(s,'Andmetabel arvväärtustega');}
function chartBars(values,labels){let s=ln(55,215,600,215)+ln(55,30,55,215);const max=Math.max(...values)*1.15;values.forEach((v,i)=>{const h=165*v/max,x=100+i*140;s+='<rect x="'+x+'" y="'+(215-h)+'" width="70" height="'+h+'" fill="#5b91cf"/>'+tx(x+35,205-h,String(v))+tx(x+35,238,labels[i]);});return svg(s,'Indeksarvude võrdlusdiagramm');}
function mapSvg(points,path,scale){let s='';for(let x=80;x<=560;x+=40)s+=ln(x,35,x,220);for(let y=35;y<=220;y+=40)s+=ln(80,y,560,y);for(let i=0;i<path.length-1;i++){const a=points[path[i]],b=points[path[i+1]];s+='<line x1="'+(100+a.x*40)+'" y1="'+(55+a.y*40)+'" x2="'+(100+b.x*40)+'" y2="'+(55+b.y*40)+'" stroke="#e16f36" stroke-width="4"/>';}points.forEach(p=>s+='<circle cx="'+(100+p.x*40)+'" cy="'+(55+p.y*40)+'" r="6" fill="#225d9e"/>'+tx(100+p.x*40,45+p.y*40,p.name));s+=tx(320,250,'1 ruudustikuühik = '+scale+' km');return svg(s,'Ruudustikuga kaart ja marsruut');}
function item(type,level,params,question,answer,choices,explanation,visual){return {type,level,params,question:visual+'<p>'+question+'</p>',answer:String(answer),choices:choices.map(String),explanation,visual:'svg',skill:type};}
function add(out,q){if(new Set([q.answer,...q.choices]).size===4)out.push(q);}
function candidates(type,level){
 const key=type+':'+level;if(CACHE.has(key))return CACHE.get(key);
 if(!TYPES.includes(type)||!LEVELS.includes(level))throw Error('UNKNOWN_DATA_PACKAGE_C_FAMILY:'+type+':'+level);
 const out=[];
 if(type==='conditional-share'){
  outer:for(let a=2;a<=35;a++)for(let b=2;b<=35;b++)for(let c=2;c<=35;c++)for(let d=2;d<=35;d++){
   const rows=[[a,b,a+b],[c,d,c+d]],p={a,b,c,d,rows};let answer,choices,question,explanation,kind;
   if(level===1){kind='row-share';answer=fmt(100*a/(a+b));choices=[fmt(100*a/(a+b+c+d)),fmt(100*a/(a+c)),fmt(100*b/(a+b))];question='Kui suur on A-rühma Jah-vastuste osakaal A-rühmas?';explanation='Tingimuslik osakaal arvutatakse A-rea sees: '+a+' / ('+a+' + '+b+') × 100 = '+answer+'%.';}
   else if(level===2){kind='column-share';answer=fmt(100*a/(a+c));choices=[fmt(100*a/(a+b+c+d)),fmt(100*a/(a+b)),fmt(100*c/(a+c))];question='Kui suur osa kõigist Jah-vastanutest kuulub A-rühma?';explanation='Võta A-rühma Jah-vastused kõigi Jah-vastuste hulgast: '+a+' / ('+a+' + '+c+') × 100 = '+answer+'%.';}
   else {kind='conditional-comparison';answer=fmt(100*a/(a+b)-100*c/(c+d));choices=[fmt(100*a/(a+b+c+d)-100*c/(a+b+c+d)),fmt(100*c/(c+d)-100*a/(a+b)),fmt(100*a/(a+c)-100*c/(a+c))];question='Mitu protsendipunkti erineb Jah-vastuste osakaal A- ja B-rühmas?';explanation='Arvuta mõlema rea tingimuslik osakaal eraldi ja lahuta: '+fmt(100*a/(a+b))+' − '+fmt(100*c/(c+d))+' = '+answer+' protsendipunkti.';}
   add(out,item(type,level,{...p,kind},question,answer,choices,'Tingimuslik osakaal kasutab nimetajana vastava rea või veeru summat, mitte kogu tabeli summat. '+explanation,tableSvg(rows)));
   if(out.length>=1500)break outer;
  }
 }else if(type==='table-missing'){
  outer:for(let a=20;a<=59;a++)for(let b=10;b<=49;b++)for(let c=5;c<=39;c++)for(let d=1;d<=20;d++){
   const p={a,b,c,d,rowTotal:c+d,known:a+b+c};let answer,choices,question,explanation,kind;
   if(level===1){kind='missing-cell';answer=d;choices=[d+1,d-1,a+b].map(String);question='Tabeli teise rea kogusumma on '+(c+d)+'. Puuduv väärtus on tähistatud küsimärgiga. Leia see.';explanation='Puuduv väärtus = rea summa − teadaolev väärtus = '+(c+d)+' − '+c+' = '+d+'.';}
   else if(level===2){kind='missing-percent';answer=fmt(100*d/(c+d));choices=[fmt(100*d/(a+b+c+d)),fmt(100*c/(c+d)),fmt(100*d/(a+b+d))];question='Kui suur protsent teise rea kogusummast moodustab puuduv väärtus?';explanation='Jaga puuduv väärtus teise rea summaga: '+d+' / '+(c+d)+' × 100 = '+answer+'%.';}
   else {kind='missing-mean';const sum=a+b+c+d;answer=fmt(sum/4);choices=[fmt((a+b+c)/3),fmt((sum-d)/4),fmt((sum+d)/4)];question='Leia nelja lahtri väärtuste aritmeetiline keskmine pärast puuduva väärtuse taastamist.';explanation='Taasta esmalt puuduv väärtus '+d+', seejärel arvuta ('+[a,b,c,d].join(' + ')+') / 4 = '+answer+'.';}
   add(out,item(type,level,{...p,kind},question,answer,choices,explanation,tableSvg([[a,b,a+b],[c,'?',c+d]],['1. veerg','2. veerg','Summa'],['1. rida','2. rida'])));
   if(out.length>=1500)break outer;
  }
 }else if(type==='index-numbers'){
  outer:for(let base=40;base<=99;base++)for(let i1=70;i1<=139;i1++)for(let i2=70;i2<=139;i2++)for(let unit=1;unit<=5;unit++){
   if(i1===i2)continue;const actual1=base*i1/100,actual2=base*i2/100,p={base,index1:i1,index2:i2,unit,actual1:fmt(actual1),actual2:fmt(actual2)};let answer,choices,question,explanation,kind;
   if(level===1){kind='index-to-value';answer=fmt(actual1*unit);choices=[fmt(base*unit),fmt(actual2*unit),fmt((base+i1)/100*unit)];question='Baasaasta väärtus oli '+(base*unit)+'. Indeks on '+i1+'. Leia perioodi tegelik väärtus.';explanation='Tegelik väärtus = baasaasta väärtus × indeks / 100 = '+(base*unit)+' × '+i1+' / 100 = '+answer+'.';}
   else if(level===2){kind='value-to-index';answer=fmt(100*actual2/base);choices=[fmt(100*actual1/base),fmt(actual2),fmt(100*base/actual2)];question='Baasaasta väärtus oli '+base+'. Hilisem väärtus on '+fmt(actual2)+'. Leia indeks (baasaasta = 100).';explanation='Indeks = hilisem väärtus / baasaasta väärtus × 100 = '+fmt(actual2)+' / '+base+' × 100 = '+answer+'.';}
   else {kind='index-change';answer=fmt(i2-i1);choices=[fmt(100*(i2-i1)/i1),fmt(i1-i2),fmt(i2/i1*100)];question='Indeks muutus väärtuselt '+i1+' väärtusele '+i2+'. Mitu indeksipunkti muutus?';explanation='Indeksipunktide muutus = '+i2+' − '+i1+' = '+answer+'. See ei ole sama mis protsentuaalne muutus.';}
   add(out,item(type,level,p,question,answer,choices,explanation,chartBars([100,i1,i2],['Baas','I periood','II periood'])));
   if(out.length>=1500)break outer;
  }
 }else if(type==='map-reading'){
  outer:for(let x1=1;x1<=7;x1++)for(let y1=1;y1<=5;y1++)for(let x2=1;x2<=7;x2++)for(let y2=1;y2<=5;y2++)for(let scale=2;scale<=8;scale++){
   if(x1===x2&&y1===y2)continue;const dx=x2-x1,dy=y2-y1,dist=Math.sqrt(dx*dx+dy*dy),p={x1,y1,x2,y2,scale,dx,dy,dist:fmt(dist)},points=[{x:x1,y:y1,name:'A'},{x:x2,y:y2,name:'B'},{x:7-x1,y:5-y1,name:'C'}],visual=mapSvg(points,[0,1],scale);let answer,choices,question,explanation,kind;
   if(level===1){kind='route-distance';answer=fmt(dist*scale);choices=[fmt((Math.abs(dx)+Math.abs(dy))*scale),fmt(dist),fmt(dist*scale*2)];question='Kui pikk on A ja B vaheline sirgjooneline kaugus, kui ühe ruudustikuühiku pikkus on '+scale+' km?';explanation='Kasuta koordinaatide kauguse valemit: √('+dx+'² + '+dy+'²) × '+scale+' = '+answer+' km.';}
   else if(level===2){kind='direction';const dirs=[];if(dy<0)dirs.push('põhi');if(dy>0)dirs.push('lõuna');if(dx>0)dirs.push('ida');if(dx<0)dirs.push('lääs');answer=dirs.join(' ja ');choices=['põhi','kirre','ida','kagu','lõuna','edel','lääs','loe'].filter(x=>!answer.includes(x)).slice(0,3);question='Millises suunas tuleb liikuda punktist A punkti B?';explanation='Võrdle koordinaate: x muutub '+dx+' ja y muutub '+dy+'. Suunad on '+answer+'.';}
   else {kind='grid-area';const area=Math.abs(dx)*Math.abs(dy);answer=String(area*scale*scale);choices=[String(area*scale),String((Math.abs(dx)+Math.abs(dy))*scale*scale),String((area+1)*scale*scale)];question='Mitu ruutkilomeetrit katab A ja B koordinaatidega määratud ristkülik, kui ruudu külg on '+scale+' km?';explanation='Laius = '+Math.abs(dx)+' ruutu, kõrgus = '+Math.abs(dy)+' ruutu. Pindala = '+Math.abs(dx)+' × '+Math.abs(dy)+' × '+scale+'² = '+answer+' km².';}
   add(out,item(type,level,p,question,answer,choices,explanation,visual));
   if(out.length>=1500)break outer;
  }
 }
 if(out.length<1500)throw Error('INSUFFICIENT_SEMANTIC_CAPACITY:'+type+':'+level+':'+out.length);
 const seen=new Set(),unique=[];for(const q of out){const sig=JSON.stringify([type,q.params,q.answer,q.choices.slice().sort()]);if(!seen.has(sig)){seen.add(sig);unique.push(q);}}
 if(unique.length<1500)throw Error('SEMANTIC_CAPACITY_BELOW_TARGET:'+type+':'+level+':'+unique.length);
 const pool=unique.slice(0,1500);CACHE.set(key,pool);return pool;
}
function difficultyFeatures(q){const p=q.params||{},nums=Object.values(p).filter(v=>typeof v==='number').map(Math.abs),magnitude=nums.length?nums.reduce((s,n)=>s+Math.log1p(n),0)/nums.length:0,answer=Number(q.answer),d=q.choices.map(Number).filter(Number.isFinite),gap=d.length?Math.min(...d.map(x=>Math.abs(x-answer)/(1+Math.abs(answer)))):.5;return {magnitude,proximity:1/(1+gap),steps:q.level,raw:.35*magnitude+.35/(1+gap)+.30*q.level};}
const rankCache=new WeakMap();function difficultyRanks(pool){if(rankCache.has(pool))return rankCache.get(pool);const sorted=pool.map((q,i)=>({item:q,index:i,raw:difficultyFeatures(q).raw})).sort((a,b)=>a.raw-b.raw);const out=sorted.map((x,i)=>({...x,rank:i+1,score:Math.round(i*100/(sorted.length-1))}));rankCache.set(pool,out);return out;}
function hash(v){const s=typeof v==='string'?v:JSON.stringify(v);let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return(h>>>0).toString(16).padStart(8,'0');}
function generate(data,{type,level=1,random=Math.random}={}){const L=level===0?1+Math.floor(random()*3):level,pool=candidates(type,L),journal=data.wave3DataCJournal||(data.wave3DataCJournal=[]),used=new Set(journal.filter(x=>x.type===type&&x.level===L).map(x=>x.semanticHash)),sig=q=>hash([type,q.params,q.answer,q.choices.slice().sort()]),available=pool.filter(q=>!used.has(sig(q)));if(!available.length)throw Error('PARAMETER_SPACE_EXHAUSTED:'+type);const ranked=difficultyRanks(pool),rank=new Map(ranked.map((x,i)=>[x.item,i]));available.sort((a,b)=>rank.get(a)-rank.get(b));const raw=available[0],semanticHash=sig(raw),opts=[raw.answer,...raw.choices],pos=Math.floor(random()*4);opts.splice(0,1);opts.splice(pos,0,raw.answer);journal.push({type,level:L,semanticHash});const row=ranked.find(x=>x.item===raw);return {...raw,id:'w3c-'+semanticHash+'-'+journal.length,semanticHash,hash:hash([type,raw.params]),correctPosition:pos,options:opts.map(value=>({value,label:value})),difficulty:{score:row.score,rank:row.rank,total:pool.length}};}
const api={TYPES,LEVELS,candidates,generate,hash,difficultyFeatures,difficultyRanks,capacity:(type,level)=>({type,level,raw:candidates(type,level).length,unique:candidates(type,level).length})};
if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.TUDataPackageC=api;
})(typeof globalThis!=='undefined'?globalThis:null);
