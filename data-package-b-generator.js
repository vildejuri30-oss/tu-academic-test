/* Wave 3 — Data package B: histogram, box plot, scatter and stacked composition. */
(function(root){
'use strict';
const TYPES=['histogram','box-plot','scatter-correlation','stacked-composition'],LEVELS=[1,2,3],CACHE=new Map();
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const svg=(body,label)=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 260" role="img" aria-label="'+esc(label)+'" style="width:100%;max-width:640px;height:auto;background:#fff;border:1px solid #dce6f2;border-radius:12px">'+body+'</svg>';
const tx=(x,y,s,size=13,anchor='middle',fill='#24364b')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="'+anchor+'" fill="'+fill+'" font-family="Arial,sans-serif">'+esc(s)+'</text>';
const ln=(x1,y1,x2,y2,color='#aab8c8',w=1)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+color+'" stroke-width="'+w+'"/>';
const rect=(x,y,w,h,color='#4f83cc')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" fill="'+color+'"/>';
const fmt=n=>String(Number(n.toFixed(2)));
function chartBars(values,labels,max,colors){let b=ln(55,210,600,210)+ln(55,30,55,210);for(let t=0;t<=4;t++){let y=210-t*42;b+=ln(55,y,600,y,'#e7edf4')+tx(43,y+4,fmt(max*t/4),10,'end');}values.forEach((v,i)=>{const x=85+i*100,h=180*v/max;b+=rect(x,210-h,52,h,colors?.[i]||'#5b91cf')+tx(x+26,205-h,String(v),12)+tx(x+26,232,labels[i],12);});return b;}
function chartBox(p){const y=v=>205-v*2.7;return ln(65,205,585,205)+ln(65,30,65,205)+[p.min,p.q1,p.med,p.q3,p.max].map((v,i)=>ln(75+i*125,y(v),75+i*125,205,'#e7edf4')).join('')+ln(130,y(p.min),510,y(p.min),'#e17b39',3)+ln(130,y(p.max),510,y(p.max),'#e17b39',3)+rect(210,y(p.q3),220,y(p.q1)-y(p.q3),'#9cc5ff')+ln(210,y(p.med),430,y(p.med),'#174f9d',4)+[p.min,p.q1,p.med,p.q3,p.max].map((v,i)=>tx(75+i*125,y(v)-8,String(v),12)).join('')+tx(320,245,'Min · Q1 · mediaan · Q3 · max',12);}
function chartScatter(points){let b=ln(55,215,600,215)+ln(55,25,55,215);for(let t=0;t<5;t++){const y=215-t*45;b+=ln(55,y,600,y,'#e7edf4')+tx(42,y+4,String(t*2),10,'end');}for(const [x,y] of points){b+='<circle cx="'+(75+x*48)+'" cy="'+(205-y*22)+'" r="5" fill="#397fc4"/>';}return b;}
function chartStack(rows,labels){let b=ln(55,215,600,215)+ln(55,30,55,215);const max=Math.max(...rows.map(r=>r.reduce((a,v)=>a+v,0)));rows.forEach((row,i)=>{let y=215;const x=110+i*165;row.forEach((v,j)=>{const h=165*v/max;y-=h;b+=rect(x,y,78,h,['#4f83cc','#e28b52','#61a68b'][j]||'#9b83c7');});b+=tx(x+39,235,labels[i],12)+tx(x+39,y-7,String(row.reduce((a,v)=>a+v,0)),11);});return b;}
function item(type,level,params,question,answer,choices,explanation,visual){return {type,level,params,question:visual+'<p>'+question+'</p>',answer:String(answer),choices:choices.map(String),explanation,visual:'svg',skill:type};}
function add(out,q){if(new Set([q.answer,...q.choices]).size===4)out.push(q);}
function candidates(type,level){
 const key=type+':'+level;if(CACHE.has(key))return CACHE.get(key);
 if(!TYPES.includes(type)||!LEVELS.includes(level))throw Error('UNKNOWN_DATA_PACKAGE_B_FAMILY:'+type+':'+level);
 const out=[];
 if(type==='histogram'){
  outer:for(let a=2;a<=9;a++)for(let b=2;b<=9;b++)for(let c=2;c<=9;c++)for(let d=2;d<=9;d++)for(let e=2;e<=9;e++){
   const v=[a,b,c,d,e],total=v.reduce((s,n)=>s+n,0),labels=['0–9','10–19','20–29','30–39','40–49'];
   if(level===1){for(let idx=0;idx<5;idx++){const p={kind:'frequency',v,idx},visual=svg(chartBars(v,labels,10),'Histogramm sagedustega '+v.join(', '));add(out,item(type,level,p,'Mitu vaatlust kuulub vahemikku '+labels[idx]+'?',v[idx],[Math.max(0,v[idx]-1),v[idx]+1,total-v[idx]],'Loe histogrammil vastava tulba kõrgus. Tulba kõrgus näitab selle klassi sagedust.',visual));}}
   else if(level===2){for(let start=0;start<4;start++){const end=start+1,part=v[start]+v[end],answer=fmt(100*part/total),p={kind:'interval-share',v,start,end,total},visual=svg(chartBars(v,labels,10),'Histogramm sagedustega '+v.join(', '));add(out,item(type,level,p,'Kui suur protsent vaatlustest jääb kokku vahemikesse '+labels[start]+' ja '+labels[end]+'?',answer,[fmt(100*v[start]/total),fmt(100*(v[start]+v[end]+v[(end+1)%5])/total),fmt(100*part/(total-v[4]+1))],'Liida kahe küsitud klassi sagedused ja jaga kõigi vaatluste arvuga. Korruta sajaga.',visual));}}
   else {let cum=0,idx=0;for(;idx<5;idx++){cum+=v[idx];if(cum>=Math.ceil(total/2))break;}const answer=labels[idx],p={kind:'median-class',v,total,medianRank:Math.ceil(total/2),medianClass:idx},visual=svg(chartBars(v,labels,10),'Histogramm mediaanklassi leidmiseks');add(out,item(type,level,p,'Millisesse klassi kuulub mediaan?',answer,labels.filter((_,i)=>i!==idx).slice(0,3),'Leia kogusageduse pool: mediaani järjekorranumber on '+p.medianRank+'. Kogu kumulatiivseid sagedusi vasakult paremale kuni see arv täitub.',visual));}
   if(out.length>=1500)break outer;
  }
 }else if(type==='box-plot'){
  outer:for(let min=0;min<=12;min++)for(let q1=min+2;q1<=min+14;q1++)for(let med=q1+2;med<=q1+14;med++)for(let q3=med+2;q3<=med+14;q3++)for(let max=q3+2;max<=q3+14;max++){
   const p={min,q1,med,q3,max},visual=svg(chartBox(p),'Kastdiagramm viie arvulise kokkuvõttega');
   if(level===1)add(out,item(type,level,{...p,kind:'median'},'Milline on andmestiku mediaan?',med,[q1,q3,min],'Mediaan on kastdiagrammi kasti sees olev keskjoon. Selle väärtus on '+med+'.',visual));
   else if(level===2){const answer=q3-q1;add(out,item(type,level,{...p,kind:'iqr'},'Leia kvartiilhaare (Q3 − Q1).',answer,[q3+q1,q3-q1+2,q3-q1-2],'Kvartiilhaare = ülemine kvartiil − alumine kvartiil = '+q3+' − '+q1+' = '+answer+'.',visual));}
   else {const answer=max-q3;add(out,item(type,level,{...p,kind:'upper-whisker'},'Kui pikk on ülemine vurr ehk maksimumi ja Q3 vahe?',answer,[max-q1,max-med,q3-min],'Ülemine vurr ulatub Q3-st maksimumini: '+max+' − '+q3+' = '+answer+'.',visual));}
   if(out.length>=1500)break outer;
  }
 }else if(type==='scatter-correlation'){
  outer:for(let slope=1;slope<=4;slope++)for(let offset=0;offset<=5;offset++)for(let noise=0;noise<=5;noise++)for(let seed=0;seed<64;seed++){
   const xs=[0,1,2,3,4,5],ys=xs.map((x,i)=>Math.max(0,Math.min(9,offset+slope*x+(((seed>>(i%6))&1)?noise:-noise))));
   const meanX=xs.reduce((a,b)=>a+b,0)/6,meanY=ys.reduce((a,b)=>a+b,0)/6;
   const cov=xs.reduce((s,x,i)=>s+(x-meanX)*(ys[i]-meanY),0),varY=ys.reduce((s,y)=>s+(y-meanY)**2,0);
   const r=varY===0?0:cov/Math.sqrt(xs.reduce((s,x)=>s+(x-meanX)**2,0)*varY);
   const p={xs,ys,slope,offset,noise,seed,r:fmt(r)},visual=svg(chartScatter(xs.map((x,i)=>[x,ys[i]])),'Punktdiagramm kuue punktiga');
   if(level===1){const answer=r>0.15?'Positiivne':r< -0.15?'Negatiivne':'Puudub selge seos';add(out,item(type,level,{...p,kind:'direction'},'Millises suunas on punktide lineaarne seos?',answer,['Positiivne','Negatiivne','Puudub selge seos','Andmeid ei piisa'].filter(x=>x!==answer),'Vaata üldist suunda vasakult paremale: tõusev pilv tähendab positiivset, langev negatiivset seost. '+answer+'.',visual));}
   else if(level===2){const abs=Math.abs(r),answer=abs>=0.85?'Tugev':abs>=0.55?'Mõõdukas':'Nõrk';add(out,item(type,level,{...p,kind:'strength'},'Hinda lineaarse seose tugevust.',answer,['Tugev','Mõõdukas','Nõrk','Väga tugev'].filter(x=>x!==answer),'Seose tugevust hinnatakse punktide koondumise järgi sirge ümber. Selles näites on korrelatsiooni absoluutväärtus ligikaudu '+fmt(abs)+', seega seos on '+answer.toLowerCase()+'.',visual));}
   else {const residuals=ys.map((y,i)=>({i,res:Math.abs(y-(meanY+(cov/17.5)*(xs[i]-meanX)))}));const outlier=residuals.reduce((a,b)=>b.res>a.res?b:a,residuals[0]).i+1;const answer='P'+outlier;const distractors=['P'+(outlier%6+1),'P'+((outlier+1)%6+1),'P'+((outlier+3)%6+1)];add(out,item(type,level,{...p,kind:'outlier',outlier},'Milline punkt paikneb kõige kaugemal punktipilve üldisest lineaarsest suunast?',answer,distractors,'Võrdle punktide kaugust üldisest tõusvast või langevast trendist. Suurima jäägiga punkt on '+answer+'.',visual));}
   if(out.length>=1500)break outer;
  }
 }else if(type==='stacked-composition'){
  outer:for(let a=5;a<=35;a+=2)for(let b=5;b<=35;b+=2)for(let c=5;c<=35;c+=2)for(let d=5;d<=35;d+=2)for(let e=5;e<=35;e+=2)for(let f=5;f<=35;f+=2){
   const rows=[[a,b,40-a-b],[c,d,40-c-d]],valid=rows.every(r=>r.every(v=>v>0));if(!valid)continue;
   const labels=['I periood','II periood'],visual=svg(chartStack(rows,labels),'Kahe perioodi koostisega virnastatud tulpdiagramm');
   if(level===1){const idx=(a+b+c+d+e+f)%3,part=rows[0][idx],total=40,answer=fmt(100*part/total);add(out,item(type,level,{kind:'within-category-share',rows,idx,total},'Kui suure osa moodustab komponent '+(idx+1)+' I perioodi koguväärtusest?',answer,[fmt(100*part/Math.max(...rows[0])),fmt(100*part/80),fmt(100*(40-part)/40)],'Jaga I perioodi valitud komponendi väärtus selle perioodi koguväärtusega 40 ja korruta sajaga.',visual));}
   else if(level===2){const idx=(a+c)%3,answer=rows[1][idx]-rows[0][idx];add(out,item(type,level,{kind:'component-difference',rows,idx},'Kui palju muutus komponendi '+(idx+1)+' absoluutväärtus I perioodist II perioodi?',answer,[rows[0][idx]-rows[1][idx],rows[1][idx]+rows[0][idx],rows[1][idx]],'Lahuta I perioodi komponendi väärtus II perioodi vastavast väärtusest: '+rows[1][idx]+' − '+rows[0][idx]+' = '+answer+'.',visual));}
   else {const idx=(b+d)%3,share1=100*rows[0][idx]/40,share2=100*rows[1][idx]/40,answer=fmt(share2-share1);add(out,item(type,level,{kind:'share-change-points',rows,idx,share1:fmt(share1),share2:fmt(share2)},'Mitu protsendipunkti muutus komponendi '+(idx+1)+' osakaal I ja II perioodi vahel?',answer,[fmt(share1-share2),fmt(share2+share1),fmt(share2)],'Arvuta mõlema perioodi osakaal eraldi ning lahuta: '+fmt(share2)+'% − '+fmt(share1)+'% = '+answer+' protsendipunkti.',visual));}
   if(out.length>=1500)break outer;
  }
 }
 if(out.length<1500)throw Error('INSUFFICIENT_SEMANTIC_CAPACITY:'+type+':'+level+':'+out.length);
 const seen=new Set(),unique=[];for(const q of out){const p={...q.params};const sig=JSON.stringify([type,p,q.answer,q.choices.slice().sort()]);if(!seen.has(sig)){seen.add(sig);unique.push(q);}}
 if(unique.length<1500)throw Error('SEMANTIC_CAPACITY_BELOW_TARGET:'+type+':'+level+':'+unique.length);
 const pool=unique.slice(0,1500);CACHE.set(key,pool);return pool;
}
function difficultyFeatures(q){const p=q.params||{},nums=Object.values(p).flatMap(v=>Array.isArray(v)?v.filter(Number.isFinite):typeof v==='number'?[v]:[]).map(Math.abs);const magnitude=nums.length?nums.reduce((s,n)=>s+Math.log1p(n),0)/nums.length:0;const answer=Number(q.answer),d=q.choices.map(Number).filter(Number.isFinite),gap=d.length?Math.min(...d.map(x=>Math.abs(x-answer)/(1+Math.abs(answer)))):0.5;return {magnitude,proximity:1/(1+gap),steps:q.level,raw:.35*magnitude+.35/(1+gap)+.30*q.level};}
const rankCache=new WeakMap();function difficultyRanks(pool){if(rankCache.has(pool))return rankCache.get(pool);const sorted=pool.map((q,i)=>({item:q,index:i,raw:difficultyFeatures(q).raw})).sort((a,b)=>a.raw-b.raw);const out=sorted.map((x,i)=>({...x,rank:i+1,score:Math.round(i*100/(sorted.length-1))}));rankCache.set(pool,out);return out;}
function hash(v){const s=typeof v==='string'?v:JSON.stringify(v);let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return(h>>>0).toString(16).padStart(8,'0');}
function generate(data,{type,level=1,random=Math.random}={}){const L=level===0?1+Math.floor(random()*3):level,pool=candidates(type,L),journal=data.wave3DataBJournal||(data.wave3DataBJournal=[]),used=new Set(journal.filter(x=>x.type===type&&x.level===L).map(x=>x.semanticHash)),sig=q=>hash([type,q.params,q.answer,q.choices.slice().sort()]),available=pool.filter(q=>!used.has(sig(q)));if(!available.length)throw Error('PARAMETER_SPACE_EXHAUSTED:'+type);const ranked=difficultyRanks(pool),rank=new Map(ranked.map((x,i)=>[x.item,i]));available.sort((a,b)=>rank.get(a)-rank.get(b));const raw=available[0],semanticHash=sig(raw),opts=[raw.answer,...raw.choices],pos=Math.floor(random()*4);opts.splice(0,1);opts.splice(pos,0,raw.answer);journal.push({type,level:L,semanticHash});const row=ranked.find(x=>x.item===raw);return {...raw,id:'w3b-'+semanticHash+'-'+journal.length,semanticHash,hash:hash([type,raw.params]),correctPosition:pos,options:opts.map(value=>({value,label:value})),difficulty:{score:row.score,rank:row.rank,total:pool.length}};}
function makeItem(raw){return {question:raw.question,answer:raw.answer,options:[raw.answer,...raw.choices].map(value=>({value,label:value}))};}
const api={TYPES,LEVELS,candidates,generate,hash,makeItem,difficultyFeatures,difficultyRanks,capacity:(type,level)=>({type,level,raw:candidates(type,level).length,unique:candidates(type,level).length})};
if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.TUDataPackageB=api;
})(typeof globalThis!=='undefined'?globalThis:null);
