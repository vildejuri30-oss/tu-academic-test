/* TÜ Academic Test — Estonian language generator
 * Morphological paradigms and algorithmic numeral composition; no sentence bank.
 */
(() => {
'use strict';
const rand=n=>Math.floor(Math.random()*n);
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=rand(i+1);[b[i],b[j]]=[b[j],b[i]];}return b;};
const paradigms=[
 {nom:'raamat',gen:'raamatu',part:'raamatut'},
 {nom:'õpilane',gen:'õpilase',part:'õpilast'},
 {nom:'inimene',gen:'inimese',part:'inimest'},
 {nom:'laps',gen:'lapse',part:'last'},
 {nom:'laud',gen:'laua',part:'lauda'},
 {nom:'aken',gen:'akna',part:'akent'},
 {nom:'pood',gen:'poe',part:'poodi'},
 {nom:'sõber',gen:'sõbra',part:'sõpra'},
 {nom:'õpik',gen:'õpiku',part:'õpikut'},
 {nom:'kingitus',gen:'kingituse',part:'kingitust'},
 {nom:'töö',gen:'töö',part:'tööd'},
 {nom:'kiri',gen:'kirja',part:'kirja'},
 {nom:'koer',gen:'koera',part:'koera'},
 {nom:'auto',gen:'auto',part:'autot'},
 {nom:'tänav',gen:'tänava',part:'tänavat'}
];
const allKnownForms=[...new Set([...paradigms].flatMap(noun=>Object.values(noun).filter(Boolean)))];
const locationParadigms=[
 {nom:'mets',gen:'metsa',part:'metsa',iness:'metsas',elat:'metsast'},
 {nom:'park',gen:'pargi',part:'parki',iness:'pargis',elat:'pargist'},
 {nom:'kool',gen:'kooli',part:'kooli',iness:'koolis',elat:'koolist'},
 {nom:'linn',gen:'linna',part:'linna',iness:'linnas',elat:'linnast'},
 {nom:'tuba',gen:'toa',part:'tuba',iness:'toas',elat:'toast'},
 {nom:'maja',gen:'maja',part:'maja',iness:'majas',elat:'majast'},
 {nom:'jõgi',gen:'jõe',part:'jõge',iness:'jões',elat:'jõest'},
 {nom:'järv',gen:'järve',part:'järve',iness:'järves',elat:'järvest'},
 {nom:'meri',gen:'mere',part:'merd',iness:'meres',elat:'merest'},
 {nom:'küla',gen:'küla',part:'küla',iness:'külas',elat:'külast'}
];
allKnownForms.push(...locationParadigms.flatMap(noun=>Object.values(noun).filter(Boolean)));
const numberToWords=n=>{
 if(!Number.isInteger(n)||n<1||n>1999)return '';
 const ones=['','üks','kaks','kolm','neli','viis','kuus','seitse','kaheksa','üheksa'];
 const teens=['kümme','üksteist','kaksteist','kolmteist','neliteist','viisteist','kuusteist','seitseteist','kaheksateist','üheksateist'];
 const tens=['','','kakskümmend','kolmkümmend','nelikümmend','viiskümmend','kuuskümmend','seitsekümmend','kaheksakümmend','üheksakümmend'];
 const hundreds=['','sada','kakssada','kolmsada','nelisada','viissada','kuussada','seitsesada','kaheksasada','üheksasada'];
 const parts=[];if(n>=1000){const thousands=Math.floor(n/1000);if(thousands!==1)return '';parts.push('tuhat');n%=1000;}
 if(n>=100){parts.push(hundreds[Math.floor(n/100)]);n%=100;}
 if(n>=10&&n<20)parts.push(teens[n-10]);else{if(n>=20){parts.push(tens[Math.floor(n/10)]);n%=10;}if(n>0)parts.push(ones[n]);}
 return parts.join(' ');
};
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return(h>>>0).toString(16).padStart(8,'0');};
const make=(type,level,params,question,answer,wrong,explanation)=>{
 const a=String(answer),w=[...new Set(wrong.map(String).filter(x=>x!==a))];
 if(w.length<3)throw Error('DISTRACTOR_SHORTAGE:'+type);
 return {type,level,params,question,answer:a,choices:w.slice(0,3),explanation};
};
const CANDIDATE_CACHE=new Map(),HASH_CACHE=new WeakMap();
function candidates(type,level=1){
 const cacheKey=type+':'+level;if(CANDIDATE_CACHE.has(cacheKey))return CANDIDATE_CACHE.get(cacheKey);
 const out=[],push=(p,q,a,w,e)=>out.push(make(type,level,p,q,a,w,e));
 if(type==='case-form'){
  const cases=level===1?['nom','gen']:level===2?['nom','gen','part']:['nom','gen','part','iness','elat'];
  const nouns=level===3?[...paradigms,...locationParadigms]:paradigms;
  const phrases={
   nom:['___ on olemas.','___ asub siin.','___ on oluline.','___ on uus.','___ on huvitav.'],
   gen:['___ nimi on kirjas.','___ suurus on teada.','___ kirjeldus on lühike.','___ asukoht on teada.','___ värv on hele.'],
   part:['Ma näen ___.','Ma otsin ___.','Ma mäletan ___.','Ma tunnen ___.','Ma vajan ___.'],
   iness:['Ma olen ___.','Ma viibin ___.','Ma asun ___.','Ma liigun ___.','Ma elan ___.'],
   elat:['Ma tulen ___.','Ma lahkun ___.','Ma eemaldun ___.','Ma väljun ___.','Ma tulen tagasi ___.']
  };
  const prompts=['Vali lausesse grammatiliselt õige vorm.','Täienda lauset sobiva käändevormiga.','Milline vorm sobib antud lause konteksti?'];
  for(let ni=0;ni<nouns.length;ni++)for(const kase of cases)for(let pi=0;pi<5;pi++)for(let phr=0;phr<3;phr++){
   const noun=nouns[ni];if(!noun[kase])continue;const answer=noun[kase],sentence=phrases[kase][pi].replace('___','_____');
   const wrong=[...new Set([noun.nom,noun.gen,noun.part,noun.iness,noun.elat,...allKnownForms].filter(x=>x&&x!==answer))].slice(0,3);
   const explanation={nom:'Nimetav kääne märgib tavaliselt lause alust.',gen:'Omastav kääne väljendab sageli kuuluvust või nimisõna täiendit.',part:'Osastav kääne esineb sageli sihitise ja kestva/osasihitisega tegevuse korral.',iness:'Seesütlev inessiiv vastab küsimusele kus? ja märgib asukohta sees.',elat:'Seestütlev elatiiv vastab küsimusele kust? ja märgib lähtekohta või seest väljumist.'}[kase];push({noun:ni,kase,context:pi,phr},prompts[phr]+'<p>'+sentence+'</p> ('+noun.nom+')',answer,wrong,explanation);
  }
 }else if(type==='object-case'){
  const contexts=[
   {id:'porridge-open',noun:'puder',sentence:'Poiss sõi ____.',answer:'putru',wrong:['puder','pudru','pudruga'],explanation:'Osastav (putru) sobib, sest lause ei esita söömist tervikliku tulemusena. EKI nimetab osastavat kõige tavalisemaks sihitise käändeks.'},
   {id:'porridge-result',noun:'puder',sentence:'Poiss sõi ____ ära.',answer:'pudru',wrong:['puder','putru','pudruga'],explanation:'Omastav (pudru) on täissihitis: lause on jaatav, tegevus on tulemuslik, puder on tervik ning sööma võimaldab siin täissihitist.'},
   {id:'porridge-negative',noun:'puder',sentence:'Poiss ei söönud ____ ära.',answer:'putru',wrong:['puder','pudru','pudruga'],explanation:'Eitavas lauses kasutatakse osasihitist: putru. Täissihitise tavatingimused ei kehti eituse korral.'},
   {id:'bread-imperative',noun:'leib',sentence:'Osta homseks ____!',answer:'leib',wrong:['leiva','leiba','leivaga'],explanation:'Käskivas kõneviisis võib täissihitis olla nimetavas: leib. EKI toob sama näite: „osta homseks leib”.'},
   {id:'partitive-verb',noun:'koosolek',sentence:'Ta alustas ____.',answer:'koosolekut',wrong:['koosolek','koosoleku','koosolekuga'],explanation:'Alustama on partitiivverb ja nõuab osasihitist: koosolekut. Pelgalt lõpetatud tegevus ei muuda seda täissihitiseks.'},
   {id:'plural-full-object',noun:'laps',sentence:'Ema saatis ____ kooli.',answer:'lapsed',wrong:['lapse','lapsi','lastega'],explanation:'Mitmuslik täissihitis on nimetavas: lapsed. EKI näide on „ema saatis lapsed kooli”; ainsuse lapse korral oleks vorm omastav.'},
   {id:'impersonal-full-object',noun:'ettepanek',sentence:'Koosolekul tehti ____.',answer:'ettepanek',wrong:['ettepaneku','ettepanekut','ettepanekuga'],explanation:'Umbisikulises tegumoes on täissihitis nimetavas: tehti ettepanek. Võrdle isikulise tegumoega „tegime ettepaneku”.'},
   {id:'da-infinitive-object',noun:'kutsikas',sentence:'Pere tegi otsuse ____ võtta.',answer:'kutsikas',wrong:['kutsika','kutsikat','kutsikaga'],explanation:'Sihitis laiendab da-tegevusnime võtta ja on nimetavas: kutsikas. Põhiverbi tegi sihitis on otsuse.'},
   {id:'da-infinitive-main-verb',noun:'kutsikas',sentence:'Pere otsustas ____ võtta.',answer:'kutsika',wrong:['kutsikas','kutsikat','kutsikaga'],explanation:'Siin kuulub võtta-infinitiiv öeldise otsustas juurde ning selle sihitis on omastavas: kutsika. Võrdle „tegi otsuse kutsikas võtta”.'},
   {id:'negative-not-but',noun:'rahakott',sentence:'Ta ei leidnud mitte võtit, vaid ____.',answer:'rahakoti',wrong:['rahakott','rahakotti','rahakotiga'],explanation:'Vastanduses „mitte .. vaid” võib täissihitis esineda ka eituse korral: rahakoti. EKI toob sama näite.'},
   {id:'pronoun-mind',noun:'mina',sentence:'Mind viidi linna vaatama.',answer:'Mind',wrong:['Mina','Minu','Minuga'],explanation:'Selles umbisikulise tegumoe lauses on asesõna mind osastavas. EKI märgib, et seal, kus nimisõnaline täissihitis oleks nimetavas, saavad need asesõnad olla ainult osastavas.'},
   {id:'numeral-two-children',noun:'laps',sentence:'Õpetaja kutsus ____ last klassi.',answer:'kaks last',wrong:['kahe lapse','kahte last','kaks lapsega'],explanation:'Arvsõnaühend kaks last on tervikuna nimetavas täissihitis. Arvsõna kaks on nimetavas, sellele järgnev nimisõna on osastava vormis last.'},
   {id:'numeral-two-pies',noun:'pirukas',sentence:'Ta sõi ____ korraga.',answer:'kaks pirukat',wrong:['kahe piruka','kahte pirukat','kaks pirukaga'],explanation:'Kaks pirukat on piiritletud hulk ja tulemuslikus kontekstis nimetavas täissihitis. EKI võrdleb seda kestva tegevuse väljendusega „sõi kaht pirukat korraga”.'},
   {id:'measure-modified',noun:'liiter',sentence:'Ostsin terve ____ piima.',answer:'liitri',wrong:['liiter','liitrit','liitriga'],explanation:'Hulga- ja mõõdunimisõna on täissihitisena eelistatult omastavas. Täiend terve välistab siin nimetava: terve liitri piima.'},
   {id:'weak-partitive-learnt',noun:'luuletus',sentence:'Poiss õppis ____ ära.',answer:'luuletuse',wrong:['luuletus','luuletust','luuletusega'],explanation:'Õppima on tavaliselt partitiivverb, kuid nõrk partitiivverb võib koos abimäärsõnaga ära lubada täissihitise: õppis luuletuse ära.'},
   {id:'weak-partitive-helped',noun:'sõber',sentence:'Aitasin ____ püsti.',answer:'sõbra',wrong:['sõber','sõpra','sõbraga'],explanation:'Aitama on nõrk partitiivverb. Täissihitis on võimalik, kui lisandub tulemust väljendav määrus püsti: aitasin sõbra püsti.'},
   {id:'weak-partitive-shoe',noun:'jalg',sentence:'King hõõrus ____ katki.',answer:'jala',wrong:['jalg','jalga','jalaga'],explanation:'Hõõruma on selles näites nõrk partitiivverb. Tulemust väljendav määrus katki lubab täissihitise: hõõrus jala katki.'},
   {id:'pronoun-all-ready',noun:'kõik',sentence:'Teeme ____ homseks valmis.',answer:'kõik',wrong:['kõigi','kõike','kõigiga'],explanation:'Asesõna kõik on täissihitisena alati nimetavas: teeme kõik homseks valmis.'},
   {id:'pronoun-all-socks',noun:'sokk',sentence:'Panin ____ kuivama.',answer:'kõik sokid',wrong:['kõigi sokkide','kõiki sokke','kõikide sokkidega'],explanation:'Kogu sihitisfraas kõik sokid on nimetavas. EKI märgib, et asesõna kõik on täissihitisena alati nimetavas.'},
   {id:'numeral-one-imperative',noun:'jäätis',sentence:'Osta ____!',answer:'üks jäätis',wrong:['ühe jäätise','ühte jäätist','ühe jäätist'],explanation:'Põhiarvsõna üks käitub täissihitise üldreegli järgi. Käskivas kõneviisis on täissihitis nimetavas: üks jäätis.'},
   {id:'numeral-one-indicative',noun:'jäätis',sentence:'Ostsin ____.',answer:'ühe jäätise',wrong:['üks jäätis','ühte jäätist','ühe jäätist'],explanation:'Jaatavas minevikulauses on ainsuslik täissihitis omastavas: ühe jäätise. Võrdle käsku „osta üks jäätis”.'},
   {id:'numeral-mitu',noun:'küsimus',sentence:'Kuulaja esitas ____.',answer:'mitu küsimust',wrong:['mitme küsimuse','mitut küsimust','mitu küsimusega'],explanation:'Mitu käitub täissihitise põhisõnana nimetavas; sellele järgnev nimisõna on osastavas: mitu küsimust.'},
   {id:'numeral-kymmend',noun:'külaline',sentence:'Kutsusime ____.',answer:'kümmekond külalist',wrong:['kümmekonna külalise','kümmekonda külalist','kümmekond külalisega'],explanation:'Ligikaudset hulka väljendav kümmekond on täissihitise põhisõnana nimetavas: kümmekond külalist.'},
   {id:'pair-numeral',noun:'raamat',sentence:'Ostsin poest ____.',answer:'paar raamatut',wrong:['paari raamatu','paari raamatut','paar raamatutega'],explanation:'Paar tähendab siin arvsõna ehk ligikaudu kahte ning on nimetavas: paar raamatut.'},
   {id:'dozen-measure',noun:'tosin',sentence:'Kõndisime terve ____ kilomeetreid.',answer:'tosina',wrong:['tosin','tosinat','tosinaga'],explanation:'Tosin on siin hulganimisõna ja tal on täiend terve. Täiendiga hulganimisõna täissihitis on omastavas: terve tosina kilomeetreid.'},
   {id:'naming-proper-name',noun:'Toomas',sentence:'Vanemad panid pojale nimeks ____.',answer:'Toomas',wrong:['Toomase','Toomast','Toomasega'],explanation:'Nimeks nimetatav pärisnimi on sihitisena harilikult nimetavas: nimeks Toomas.'},
   {id:'direct-command-document',noun:'dokument',sentence:'Palume kaasa võtta isikut tõendav ____.',answer:'dokument',wrong:['dokumendi','dokumenti','dokumendiga'],explanation:'Palume väljendab siin vahetut käsku koos da-tegevusnimega võtta. Nimisõnaline täissihitis on nimetavas: dokument.'},
   {id:'mixed-objects-wine',noun:'vein',sentence:'Õhtul pakume klaasikese ____ ja meelelahutust.',answer:'veini',wrong:['vein','veiniga','veinist'],explanation:'EKI näites on klaasikese veini täissihitisfraas: põhisõna klaasikese on omastavas ja veini osastavas; meelelahutust on eraldi osasihitis.'},
   {id:'mixed-objects-entertainment',noun:'meelelahutus',sentence:'Õhtul pakume klaasikese veini ja ____.',answer:'meelelahutust',wrong:['meelelahutus','meelelahutuse','meelelahutusega'],explanation:'Määramata ja loendamatu meelelahutus on osasihitis, kuigi samas lauses on klaasikese veini täissihitis.'},
   {id:'mixed-objects-sleeping-bag',noun:'magamiskott',sentence:'Võtan kaasa ____, toidunõud, toitu ja jooke.',answer:'magamiskoti',wrong:['magamiskott','magamiskotti','magamiskotiga'],explanation:'Ainsuslik terviklik täissihitis on omastavas. Samas loetelus on mitmuslik täissihitis nimetavas ning määramata objektid osastavas.'},
   {id:'mixed-objects-dishes',noun:'toidunõud',sentence:'Võtan kaasa magamiskoti, ____, toitu ja jooke.',answer:'toidunõud',wrong:['toidunõude','toidunõusid','toidunõudega'],explanation:'Mitmuslik täissihitis on nimetavas. Samas lauses on magamiskoti omastavas ning määramata toitu ja jooke osastavas.'},
   {id:'mixed-objects-food',noun:'toit',sentence:'Võtan kaasa magamiskoti, toidunõud, ____ ja jooke.',answer:'toitu',wrong:['toit','toidu','toiduga'],explanation:'Määramata kogust väljendav toit on osasihitis. Samas loetelus on magamiskoti omastavas ja toidunõud nimetavas.'},
   {id:'mixed-verbs-finish',noun:'võistlemine',sentence:'Sportlane lõpetas ____ ja alustas treeneritööd.',answer:'võistlemise',wrong:['võistlemine','võistlemist','võistlemisega'],explanation:'Lõpetama võimaldab tulemuslikus kontekstis täissihitist. Alustama nõuab osasihitist.'},
   {id:'mixed-verbs-start',noun:'treeneritöö',sentence:'Sportlane lõpetas võistlemise ja alustas ____.',answer:'treeneritööd',wrong:['treeneritöö','treeneritööle','treeneritööga'],explanation:'Alustama on partitiivverb ja nõuab osasihitist. Lõpetama võimaldab samas lauses täissihitist.'},
   {id:'mixed-singular-plural',noun:'esimees',sentence:'Komisjon kinnitas esimehe kandidaatideks Mari Maasika ja ____.',answer:'varasemad esimehed',wrong:['varasemate esimeeste','varasemaid esimehi','varasemate esimeestega'],explanation:'Mitmuslik täissihitis on nimetavas; samas lauses on Mari Maasika ainsuslik täissihitis omastavas.'},
   {id:'mixed-object-pronoun',noun:'liikleja',sentence:'Kihutaja pani ohtu ____, oma kaaslase ja iseennast.',answer:'teised liiklejad',wrong:['teiste liiklejate','teisi liiklejaid','teiste liiklejatega'],explanation:'Mitmuslik täissihitis on nimetavas; oma kaaslase on omastavas ja iseennast osastavas.'},
   {id:'mixed-object-companion',noun:'kaaslane',sentence:'Kihutaja pani ohtu teised liiklejad, ____ ja iseennast.',answer:'oma kaaslase',wrong:['oma kaaslane','oma kaaslast','oma kaaslasega'],explanation:'Ainsuslik täissihitis on omastavas; teised liiklejad on nimetavas ja iseennast osastavas.'},
   {id:'adjective-genitive-object',noun:'raamat',sentence:'Ma lugesin läbi ____.',answer:'põneva raamatu',wrong:['põnev raamat','põnevat raamatut','põneva raamatut'],explanation:'Jaatavas tulemuslikus lauses on ainsuslik täissihitis omastavas. Omadussõnaline täiend ühildub põhjaga: põneva raamatu.'},
   {id:'adjective-partitive-duration',noun:'raamat',sentence:'Ma lugesin kaks tundi ____.',answer:'põnevat raamatut',wrong:['põnev raamat','põneva raamatu','põnevat raamatu'],explanation:'Kaks tundi kestnud tegevus ei esita lugemist lõpetatud tulemusena, seega osasihitis on osastavas. Omadussõna ühildub: põnevat raamatut.'},
   {id:'adjective-negative-object',noun:'auto',sentence:'Ma ei ostnud ____.',answer:'uut autot',wrong:['uus auto','uue auto','uut auto'],explanation:'Eitavas lauses on sihitis osastavas: uut autot. Omadussõnaline täiend ühildub nimisõnaga käändes.'},
   {id:'adjective-plural-object',noun:'naaber',sentence:'Kutsusime külla ____.',answer:'uued naabrid',wrong:['uute naabrite','uusi naabreid','uued naabreid'],explanation:'Mitmuslik täissihitis on nimetavas. Omadussõna ühildub nimisõnaga arvus ja käändes: uued naabrid.'},
   {id:'adjective-da-nominative',noun:'maja',sentence:'Pere tegi otsuse ____ ehitada.',answer:'uus maja',wrong:['uue maja','uut maja','uus majas'],explanation:'Sihitis laiendab da-tegevusnime ehitada, mistõttu täissihitis on nimetavas: uus maja. Omadussõna ühildub nimisõnaga.'},
   {id:'adjective-da-genitive',noun:'maja',sentence:'Pere otsustas ____ ehitada.',answer:'uue maja',wrong:['uus maja','uut maja','uue majas'],explanation:'Siin kuulub ehitada öeldise otsustas juurde ja selle ainsuslik täissihitis on omastavas: uue maja. Võrdle: tegi otsuse uus maja ehitada.'},
   {id:'adjective-direct-command',noun:'avaldus',sentence:'Palun esitada ____.',answer:'uus avaldus',wrong:['uue avalduse','uut avaldust','uus avaldusega'],explanation:'Palun esitada väljendab vahetut käsku koos da-tegevusnimega. Nimisõnaline täissihitis on nimetavas: uus avaldus.'},
   {id:'adjective-negative-infinitive',noun:'raamat',sentence:'Ta ei lugenud ____ läbi.',answer:'põnevat raamatut',wrong:['põnev raamat','põneva raamatu','põnevat raamatu'],explanation:'Eitus nõuab osasihitist ka siis, kui lauses on läbi. Mõlemad sõnad on osastavas: põnevat raamatut.'}
  ];
  const limit=level===1?2:level===2?8:contexts.length;
  const prompts=['Vali sihitise jaoks õige käändevorm.','Täienda lauset grammatiliselt sobiva vormiga.','Milline vorm sobib selle lause sihitiseks?'];
  for(const item of contexts.slice(0,limit))for(let phr=0;phr<3;phr++){
   const sentence=item.sentence.replace('____','_____');
   push({context:item.id,phr,noun:item.noun},prompts[phr]+'<p>'+sentence+'</p>',item.answer,item.wrong,item.explanation);
  }
 }else if(type==='rektsioon'){
  const contexts=[
   {id:'interest-elative',sentence:'Ta huvitub ____.',answer:'muusikast',wrong:['muusikale','muusikasse','muusikaga'],explanation:'Huvituma nõuab huviobjekti seestütlevas käändes: huvituma millest? Ta huvitub muusikast.'},
   {id:'rely-allative',sentence:'Projekt tugineb ____.',answer:'viieaastasele töökogemusele',wrong:['viieaastases töökogemuses','viieaastasest töökogemusest','viieaastase töökogemusega'],explanation:'Tuginema nõuab alaleütlevat käänet: tuginema millele? EKI näide: tugineb viieaastasele töökogemusele.'},
   {id:'based-adessive',sentence:'Uus lahendus põhineb ____.',answer:'uuringul',wrong:['uuringule','uuringust','uuringuga'],explanation:'Põhinema rektsioonis domineerib alalütlev: põhinema millel? Uus lahendus põhineb uuringul.'},
   {id:'hope-postposition',sentence:'Ma loodan ____.',answer:'sinu peale',wrong:['sinu pealele','sinust','sinu peal'],explanation:'Lootma selles tähenduses kasutab kaassõnaühendit kelle/mille peale: loodan sinu peale. Võrdle: usaldan sind.'},
   {id:'inform-partitive',sentence:'Teavitasin __ muudatusest.',answer:'sind',wrong:['sinule','sinust','sinu peale'],explanation:'Teavitama nõuab teavitamise adressaati osastavas: teavitan keda? Teavitasin sind muudatusest. Võrdle: teatasin sulle muudatusest.'},
   {id:'announce-allative',sentence:'Teatasin __ muudatusest.',answer:'sulle',wrong:['sind','sinust','sinu peale'],explanation:'Teatama kasutab adressaadi puhul alaleütlevat: teatan kellele? Teatasin sulle muudatusest. Võrdle: teavitasin sind muudatusest.'},
   {id:'understand-partitive',sentence:'Ma mõistan ____.',answer:'sind',wrong:['sinust','sinule','sinu peale'],explanation:'Mõistma võtab inimese tähenduses sihitise osastavas: mõistan keda? Mõistan sind. Võrdle: saan sinust aru.'},
   {id:'understand-elative',sentence:'Ma saan ____ aru.',answer:'sinust',wrong:['sind','sinule','sinu peale'],explanation:'Väljend aru saama nõuab elatiivi: saan kellest/millest aru? Saan sinust aru. Võrdle: mõistan sind.'},
   {id:'guide-partitive',sentence:'Õpetaja juhendab ____.',answer:'õpilasi',wrong:['õpilastele','õpilastest','õpilastega'],explanation:'Juhendama kasutab juhendatava kohta osastavas sihitist: juhendan keda? Õpetaja juhendab õpilasi.'},
   {id:'give-advice-allative',sentence:'Õpetaja annab ____ nõu.',answer:'õpilastele',wrong:['õpilasi','õpilastest','õpilastega'],explanation:'Andma väljendab nõu saajat alaleütlevas: annab kellele? Õpetaja annab õpilastele nõu.'},
   {id:'perform-comitative',sentence:'Näitleja esineb laval ____.',answer:'ettekandega',wrong:['ettekandena','ettekandest','ettekandele'],explanation:'Esinema tähenduses „midagi avalikult ette kandma” kasutab kaasaütlevat: esineb ettekandega.'},
   {id:'perform-essive',sentence:'Ta esineb selles loos ____.',answer:'eraisikuna',wrong:['eraisikuga','eraisikust','eraisikule'],explanation:'Esinema tähenduses „end kellegi rolli panema” kasutab saavkäänet: esineb eraisikuna.'},
   {id:'participate-project',sentence:'Ta osaleb ____.',answer:'projektis',wrong:['projektile','projektist','projektiga'],explanation:'Osalema kasutatakse tavaliselt seesütlevaga projektide, programmide ja tööde puhul: osaleb projektis.'},
   {id:'participate-competition',sentence:'Ta osaleb ____.',answer:'võistlusel',wrong:['võistlusesse','võistlusest','võistlusega'],explanation:'Võistluse, konkursi või ürituse puhul kasutatakse tavaliselt alalütlevat: osaleb võistlusel.'},
   {id:'register-program',sentence:'Ta registreerus täiendusõppe____.',answer:'programmi',wrong:['programmil','programmist','programmiga'],explanation:'Täiendusõppeprogrammi puhul on tavapärane sisseütlev suunarektsioon: registreerus programmi.'},
   {id:'register-course',sentence:'Ta registreerus ____.',answer:'kursusele',wrong:['kursusesse','kursusest','kursusega'],explanation:'Kursuse puhul kasutatakse tavaliselt alaleütlevat: registreerus kursusele.'},
   {id:'divide-illative',sentence:'Lapsed jaotati ____.',answer:'rühmadesse',wrong:["rühmades","rühmadest","rühmadele"],explanation:'Jaotama nõuab sihtkohta väljendavat sisseütlevat: jaotati rühmadesse.'},
   {id:'accompany-comitative',sentence:'____ kaasnevad kohustused.',answer:'õigustega',wrong:["õigustesse","õigustest","õigustele"],explanation:'Kaasnema kasutab siin kaasaütlevat: õigustega kaasnevad kohustused.'},
   {id:'clean-elative',sentence:'Tee oli ____.',answer:'lumest puhas',wrong:["lumele puhas","lumes puhas","lumega puhas"],explanation:'Omadussõna puhas laiend on selles tähenduses seestütlevas: lumest puhas.'},
   {id:'success-inessive',sentence:'Tal on ____ edu.',answer:'spordis',wrong:["spordile","spordist","spordiga"],explanation:'Nimisõna edu laiend väljendab tegevusala seesütlevas: edu spordis.'},
   {id:'far-elative',sentence:'Ma olen ____.',answer:'kodust kaugel',wrong:["kodule kaugel","kodus kaugel","koduga kaugel"],explanation:'Määrsõna kaugel seob lähtekohta väljendava laiendi seestütlevaga: kodust kaugel.'},
   {id:'attraction-postposition',sentence:'Tunnen ____ külgetõmmet.',answer:'tema vastu',wrong:["temale peale","temast läbi","temaga kaasa"],explanation:'Külgetõmme kellegi vastu väljendub kaassõnaühendiga vastu + osastav: tema vastu.'},
   {id:'fear-partitive',sentence:'Ta kardab ____.',answer:'pimedust',wrong:["pimedusele","pimedusest","pimedusega"],explanation:'Kartma on partitiivverb: kardab mida? pimedust.'},
   {id:'believe-illative',sentence:'Ma usun ____.',answer:'sinusse',wrong:["sinust","sinule","sinuga"],explanation:'Tähenduses uskuma kellessegi kasutatakse sisseütlevat: usun sinusse.'},
   {id:'depend-elative',sentence:'Ta sõltub ____.',answer:'sinust',wrong:["sinusse","sinule","sinuga"],explanation:'Sõltuma nõuab seestütlevat: sõltub kellest? sinust.'},
   {id:'give-up-elative',sentence:'Ta loobus ____.',answer:'võimalusest',wrong:["võimalusele","võimalusesse","võimalusega"],explanation:'Loobuma nõuab seestütlevat: loobus millest? võimalusest.'},
   {id:'talk-elative',sentence:'Ta räägib ____.',answer:'oma tööst',wrong:["oma tööle","oma töösse","oma tööga"],explanation:'Rääkima teemast kasutab seestütlevat: räägib millest? oma tööst.'},
   {id:'think-allative',sentence:'Ta mõtleb ____.',answer:'tulevikule',wrong:["tulevikus","tulevikust","tulevikuga"],explanation:'Mõtlema kasutab mõtteobjekti puhul alaleütlevat: mõtleb millele? tulevikule.'},
   {id:'answer-allative',sentence:'Ta vastab ____.',answer:'küsimusele',wrong:["küsimuses","küsimusest","küsimusega"],explanation:'Vastama nõuab alaleütlevat: vastab millele? küsimusele.'},
   {id:'prepare-translative',sentence:'Ta valmistub ____.',answer:'eksamiks',wrong:["eksamil","eksamist","eksamile"],explanation:'Valmistuma kasutab saavkäänet: valmistub milleks? eksamiks.'},
   {id:'satisfied-comitative',sentence:'Ta on ____ rahul.',answer:'tulemusega',wrong:["tulemusele","tulemusest","tulemuses"],explanation:'Rahul olema nõuab kaasaütlevat: millega rahul? tulemusega.'},
   {id:'interested-adjective-elative',sentence:'Ta on ____.',answer:'kunstist huvitatud',wrong:["kunstile huvitatud","kunstiga huvitatud","kunstis huvitatud"],explanation:'Omadussõna huvitatud laiend on seestütlevas: kunstist huvitatud.'},
   {id:'inf-hakkama-ma',sentence:'Ta hakkas ____.',answer:'vastama',wrong:["vastata","vastanud","vastamisega"],explanation:'Hakkama nõuab ma-infinitiivi: hakkas vastama.'},
   {id:'inf-puutma-da',sentence:'Ta püüdis ____.',answer:'vastata',wrong:["vastama","vastanud","vastamisega"],explanation:'Püüdma nõuab da-infinitiivi: püüdis vastata.'},
   {id:'inf-voima-da',sentence:'Ta võib ____.',answer:'õppida',wrong:["õppima","õppinud","õppimisega"],explanation:'Võima kasutab da-infinitiivi: võib õppida.'},
   {id:'inf-jaama-ma',sentence:'Ta jäi ____.',answer:'ootama',wrong:["oodata","oodanud","ootamisega"],explanation:'Jääma tegevuse jätkumise tähenduses nõuab ma-infinitiivi: jäi ootama.'},
   {id:'inf-minema-ma',sentence:'Ta läks ____.',answer:'õppima',wrong:["õppida","õppinud","õppimisega"],explanation:'Minema + tegevuse eesmärk kasutab ma-infinitiivi: läks õppima.'},
   {id:'inf-soovima-da',sentence:'Ta soovib ____.',answer:'õppida',wrong:["õppima","õppinud","õppimisega"],explanation:'Soovima kasutab da-infinitiivi: soovib õppida.'},
   {id:'inf-otsustama-da',sentence:'Ta otsustas ____.',answer:'lahkuda',wrong:["lahkuma","lahkunud","lahkumisega"],explanation:'Otsustama kasutab da-infinitiivi: otsustas lahkuda.'},
   {id:'inf-keelduma-mast',sentence:'Ta keeldus ____.',answer:'vastamast',wrong:["vastama","vastata","vastamisega"],explanation:'Keelduma nõuab mast-infinitiivi: keeldus vastamast.'},
   {id:'clause-et-teatama',sentence:'Korraldajad teatasid, ____.',answer:'et üritus jääb ära',wrong:["kas üritus jääb ära","millal üritus jääb ära","ürituse jäämisest ära"],explanation:'Teatama võib võtta sisulise teate edasiandva et-kõrvallause.'},
   {id:'clause-kas-kusima',sentence:'Ta küsis, ____.',answer:'kas rong juba väljus',wrong:["et rong juba väljus","rongi juba väljumisest","millal rong juba väljus"],explanation:'Jah/ei-küsimuse kaudne edasiandmine kasutab kas-kõrvallauset.'},
   {id:'clause-miks-selgitama',sentence:'Õpetaja selgitas, ____.',answer:'miks vastus on vale',wrong:["et vastus on vale","kas vastus on vale","vastuse valeks olemist"],explanation:'Selgitama võib siduda põhjendust küsiva miks-kõrvallausega.'},
   {id:'clause-millal-teadma',sentence:'Ma ei tea, ____.',answer:'millal ta saabub',wrong:["et ta saabub","kas ta saabub","ta saabumise aega"],explanation:'Teadma võtab teadmata aja kohta millal-kõrvallause.'},
   {id:'clause-kuidas-uurima',sentence:'Teadlane uuris, ____.',answer:'kuidas seade töötab',wrong:["et seade töötab","kas seade töötab","seadme töötamist"],explanation:'Uurima võib võtta mehhanismi täpsustava kuidas-kõrvallause.'},
   {id:'clause-kuhu-kusima',sentence:'Ta küsis, ____.',answer:'kuhu buss sõidab',wrong:["et buss sõidab","kas buss sõidab","bussi sõidusuunda"],explanation:'Küsima võtab suunda täpsustava kuhu-kõrvallause.'},
   {id:'clause-kuidas-maaram',sentence:'Ma mäletan, ____.',answer:'kuidas me kohtusime',wrong:["et me kohtusime","kas me kohtusime","meie kohtumist"],explanation:'Mäletama võib võtta meenutatavat sündmust täpsustava kuidas-kõrvallause.'},
   {id:'clause-et-lootma',sentence:'Ma loodan, ____.',answer:'et jõuame õigeks ajaks',wrong:["kas jõuame õigeks ajaks","millal jõuame õigeks ajaks","õigeks ajaks jõudmisest"],explanation:'Lootma võib siduda ootuse sisulise et-kõrvallausega.'}
  ];
  const limit=level===1?4:level===2?10:contexts.length;
  const prompts=['Vali põhisõna nõutud rektsioonivorm.','Täienda lauset sobiva rektsioonilise laiendiga.','Milline vorm vastab selle sõna tähendusele ja rektsioonile?'];
  for(const item of contexts.slice(0,limit))for(let phr=0;phr<3;phr++){
   const sentence=item.sentence.replace('____','_____');
   push({context:item.id,phr},prompts[phr]+'<p>'+sentence+'</p>',item.answer,item.wrong,item.explanation);
  }
 }else if(type==='numerals'){
  const nums=[];const limit=level===1?30:99;for(let n=1;n<=limit;n++)nums.push(n);if(level===1)nums.push(40,50,100);else if(level===2)nums.push(100,200,500);else nums.push(100,101,110,125,200,250,300,500,999,1000);
  const prompts=['Kirjuta arv sõnadega: {n}.','Milline on arvu {n} sõnaline kuju?','Esita arv {n} eesti keeles sõnadega.'];
  const reverse=['Millist arvu tähistab „{w}”?','Kirjuta sõnadega esitatud arv numbritena: „{w}”.','Leia arv, mis vastab väljendile „{w}”.'];
  for(const n of nums)for(let phr=0;phr<3;phr++){
   const words=numberToWords(n),nearbyWords=[n+1,n+2,n+10].filter(x=>x>=1&&x<=1999&&x!==n).map(numberToWords);
   const wrong=nearbyWords.slice(0,3);
   push({n,direction:'to-words',phr},prompts[phr].replace('{n}',n),words,wrong,'Moodusta arv osade kaupa: sajad, kümned ja ühelised. Kirjuta osad eesti keeles tavapärases järjekorras.');
   const nearby=[n+1,n+2,n+10].filter(x=>x>=1&&x<=1999&&x!==n).slice(0,3);
   push({n,direction:'to-number',phr},reverse[phr].replace('{w}',words),n,nearby,'Tõlgenda sõnalist arvu samade kohaväärtuste kaupa: tuhanded, sajad, kümned ja ühelised.');
  }
 }
 const result=[...new Map(out.map(x=>[JSON.stringify([x.question,x.answer,[...x.choices].sort()]),x])).values()];CANDIDATE_CACHE.set(cacheKey,result);return result;
}
function generate(data,{type,level=1}={}){
 const all=candidates(type,level),journal=data.languageGeneratorJournal||(data.languageGeneratorJournal=[]),used=new Set(journal.map(x=>x.hash));
 const available=shuffle(all.filter(x=>{let h=HASH_CACHE.get(x);if(!h){h=hash(JSON.stringify(x.params));HASH_CACHE.set(x,h);}return !used.has(h);}));
 if(!available.length)throw Error('PARAMETER_SPACE_EXHAUSTED:'+type);
 const raw=available[0],h=hash(JSON.stringify(raw.params)),values=shuffle([raw.answer,...raw.choices]);
 const state=data.languagePositionState||(data.languagePositionState={bag:[],counts:[0,0,0,0]});
 if(!state.bag.length)state.bag=shuffle([0,1,2,3]);
 const pos=state.bag.pop(),answer=String(raw.answer),options=values.filter(x=>String(x)!==answer);options.splice(pos,0,answer);
 state.counts[pos]=(state.counts[pos]||0)+1;journal.push({hash:h,type,level,issuedAt:new Date().toISOString()});
 return {...raw,id:'lang-'+h+'-'+journal.length,hash:h,options:options.map(value=>({value:String(value),label:String(value)})),correctPosition:pos};
}
const TYPES=['case-form','object-case','rektsioon','numerals'];
window.TULanguageGenerator={TYPES,candidates,generate,numberToWords,paradigms,locationParadigms,hash};
})();