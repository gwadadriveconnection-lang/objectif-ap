{
const $=i=>document.getElementById(i),KEY='objectif-ap-v1';
const NEW=()=>({les:{},box:{},ges:{},chk:{},txt:{},days:[],oral:[],lv:0,slow:false,prog:{},qz:[],cas:{},cv:0,neuf:''});
let S=NEW();
try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()-o);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// Contenu passé de 11 à 24 leçons : le pourcentage est recalculé, la courbe repart de là.
if(S.cv<2){if(S.days.length)S.neuf=day();S.prog={};S.cv=2;save()}
const work=()=>{if(!S.days.includes(day()))S.days.push(day());S.prog[day()]=pct();save();stats()};
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const R=(a,b)=>a+(Math.random()*(b-a+1)|0);
const esc=x=>String(x).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');

// ---------- Dessins ----------
const K='#0f3644',P='#e9a27c',H='#f0512d',B='#7cc4d4',W0='#fff',Y='#ffd052';
const sw=`stroke="${K}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"`;
const SY={
hand:`<path d="M-12 18V2q0-4 3.5-4T-5 2V-12q0-4 3.5-4t3.5 4V-15q0-4 3.5-4T9-15v5q0-4 3.500-3.500T16-9V8q0 12-14 12z" fill="${P}" ${sw}/><path d="M-5 2v5M2-12V3M9-10V3" ${sw} fill="none"/>`,
tap:`<path d="M-20-14H4q14 0 14 14v6H8V0q0-4-4-4h-24z" fill="#c9d6da" ${sw}/><path d="M-8-14v-8M-15-22H-1" ${sw}/><path d="M13 12v6M13 23v5" stroke="${B}" stroke-width="4" stroke-linecap="round"/>`,
soap:`<rect x="-9" y="-12" width="18" height="30" rx="5" fill="${H}" ${sw}/><path d="M-4-12v-8h8v8M4-20h8" fill="none" ${sw}/><rect x="-5" y="-1" width="10" height="9" rx="2" fill="${W0}"/>`,
foam:`<g fill="${W0}" ${sw}><circle r="8"/><circle cx="12" cy="8" r="5"/><circle cx="-9" cy="10" r="4"/></g>`,
drop:`<path d="M0-18q14 18 14 25a14 14 0 0 1-28 0q0-7 14-25z" fill="${B}" ${sw}/>`,
towel:`<rect x="-16" y="-18" width="32" height="36" rx="3" fill="${Y}" ${sw}/><path d="M-16-8h32M-16 10h32" ${sw}/>`,
diaper:`<path d="M-20-12H20V-3Q10 0 7 14H-7Q-10 0-20-3z" fill="${W0}" ${sw}/><path d="M-20-8h6M20-8h-6" stroke="${H}" stroke-width="5"/>`,
eye:`<path d="M-20 0Q0-20 20 0Q0 20-20 0z" fill="${W0}" ${sw}/><circle r="6.500" fill="${K}"/>`,
arrow:`<path d="M-20 0H14M4-11L16 0L4 11" fill="none" stroke="${H}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
check:`<circle r="15" fill="#4caf7d" ${sw}/><path d="M-7 0l5 6 9-11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
note:`<rect x="-15" y="-20" width="30" height="40" rx="4" fill="${W0}" ${sw}/><path d="M-8-9H8M-8 0H8M-8 9H2" ${sw}/><rect x="-7" y="-24" width="14" height="7" rx="2" fill="${H}" ${sw}/>`,
can:`<rect x="-16" y="-16" width="32" height="34" rx="4" fill="${Y}" ${sw}/><path d="M-16-7h32" ${sw}/><text y="9" text-anchor="middle" font-size="10" font-weight="700" fill="${K}">LAIT</text>`,
bottle:`<path d="M-9-10H9V18q0 4-4 4H-5q-4 0-4-4z" fill="${W0}" ${sw}/><path d="M-9 3H9V18q0 4-4 4H-5q-4 0-4-4z" fill="${B}" ${sw}/><rect x="-11" y="-16" width="22" height="7" rx="2" fill="${H}" ${sw}/><path d="M-5-16q1-10 5-10t5 10z" fill="${P}" ${sw}/>`,
turn:`<path d="M14-6A15 15 0 1 0 14 7M15-16v11H4" fill="none" stroke="${H}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
bin:`<path d="M-13-10H13L10 20H-10z" fill="#c9d6da" ${sw}/><path d="M-17-11H17M-5-11v-6H5v6M-4-3l1 16M4-3L3 13" fill="none" ${sw}/>`,
body:`<path d="M-9-18Q0-10 9-18L21-10 15 0 10-3V10Q4 12 3 20H-3Q-4 12-10 10V-3L-15 0-21-10z" fill="${B}" ${sw}/>`,
tub:`<path d="M-34-10H34Q32 16 18 16H-18Q-32 16-34-10z" fill="${W0}" ${sw}/><path d="M-32-3q8-6 16 0t16 0 16 0 16 0Q28 12 18 13H-18Q-28 12-32-3z" fill="${B}"/><path d="M-34-10H34Q32 16 18 16H-18Q-32 16-34-10z" fill="none" ${sw}/>`,
thermo:`<path d="M-5-24q5-5 10 0V6a10 10 0 1 1-10 0z" fill="${W0}" ${sw}/><circle cy="14" r="6" fill="${H}"/><path d="M0 12V-10" stroke="${H}" stroke-width="4"/>`,
baby:`<path d="M-6-7Q-14-22-22-19M-6 8Q-12 20-20 19M24-6Q34-10 38-7M24 6Q34 11 38 7" stroke="${P}" stroke-width="7" stroke-linecap="round" fill="none"/><rect x="-10" y="-11" width="38" height="22" rx="10" fill="${H}" ${sw}/><circle cx="-20" r="13" fill="${P}" ${sw}/><path d="M-18-5q3 2 0 4M-18 2q3 2 0 4" fill="none" stroke="${K}" stroke-width="2"/>`,
bedempty:`<rect x="-42" y="-26" width="84" height="52" rx="7" fill="${K}"/><rect x="-36" y="-20" width="72" height="40" rx="4" fill="${W0}"/>`,
sleepbag:`<path d="M-12-24Q0-14 12-24L16-6Q26 18 18 26H-18Q-26 18-16-6z" fill="${H}" ${sw}/><path d="M0-17V24" stroke="#fff" stroke-width="2.500" stroke-dasharray="4 3"/>`,
window:`<rect x="-20" y="-20" width="40" height="40" rx="3" fill="${B}" ${sw}/><path d="M0-20V20M-20 0H20" ${sw}/>`,
clock:`<circle r="19" fill="${W0}" ${sw}/><path d="M0-12V0L8 6" fill="none" ${sw}/>`};
SY.feed=`<g transform="rotate(32)">${SY.baby}</g><path d="M-34 14Q-14 34 30 34" stroke="${B}" stroke-width="11" stroke-linecap="round" fill="none"/><g transform="translate(8 -20) rotate(-105) scale(.8)">${SY.bottle}</g>`;
SY.bed=SY.bedempty+`<g transform="scale(.85) translate(-2 0)">${SY.baby}</g>`;
const pic=a=>`<svg viewBox="0 0 120 86" aria-hidden="true"><rect width="120" height="86" rx="12" fill="#dff1f3"/>${a.map(([k,x,y,s=1])=>`<g transform="translate(${x} ${y}) scale(${s} ${Math.abs(s)})">${SY[k]}</g>`).join('')}</svg>`;
const l=(d,w=11,c=P)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,hd=(x,y)=>`<circle cx="${x}" cy="${y}" r="17" fill="${P}" ${sw}/><circle cx="${x+7}" cy="${y-2}" r="2" fill="${K}"/><path d="M${x+6} ${y+6}q4 2 7-1" fill="none" ${sw}/>`;
const PO={
ventre:l('M84 78L92 96')+l('M20 96H40')+l('M42 92L76 74',24,H)+hd(98,54),
assis:l('M62 94H98')+l('M66 62L84 80')+l('M60 60V84',26,H)+hd(64,34),
debout:l('M54 82V98M68 82V98')+l('M66 58L92 52')+l('M61 58V78',24,H)+hd(63,32)+`<path d="M94 50V100M94 50h20" ${sw} fill="none"/>`,
marche:l('M56 80L46 98M66 80L78 97')+l('M54 58L36 66M68 58L88 50')+l('M61 57V76',23,H)+hd(64,31),
saute:l('M54 68L40 76M68 68L82 78')+l('M52 46L34 32M70 46L88 30')+l('M61 45V64',23,H)+hd(62,20)};
const pose=k=>`<svg viewBox="0 0 120 106" aria-hidden="true"><path d="M8 102H112" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>${PO[k]}</svg>`;

// ---------- Lecture à voix haute (fichiers enregistrés dans audio/) ----------
const au=new Audio();au.preload='none';let playing=null,queue=[];
const rate=()=>{au.defaultPlaybackRate=au.playbackRate=S.slow?.85:1};
const mark=()=>{document.querySelectorAll('[data-say]').forEach(b=>{const k=b.dataset.say,on=playing===k;b.textContent=on?(au.paused?'Reprendre':'Pause'):k==='*'?'Tout écouter':'Écouter l\'essentiel'});document.querySelectorAll('[data-slow]').forEach(b=>b.setAttribute('aria-pressed',String(!!S.slow===(b.dataset.slow==='1'))));$('stopall').hidden=!playing};
const hush=()=>{playing=null;queue=[];au.pause();mark()};
const fail=e=>{if(e&&e.name==='AbortError')return;hush();$('sayerr').textContent='La lecture ne démarre pas. Vérifie ta connexion Internet pour la première écoute, puis réessaie.'};
const next=()=>{const k=queue.shift();if(!k)return hush();au.src='audio/'+k+'-3.mp3';rate();$('sayerr').textContent=playing==='*'?'Leçon en cours : '+L.find(x=>x[0]===k)[1]:'';au.play().then(mark).catch(fail)};
const say=k=>{if(playing===k){if(au.paused)au.play().then(mark).catch(fail);else au.pause();return mark()}
au.pause();playing=k;queue=k==='*'?L.map(x=>x[0]):[k];next()};
au.onended=()=>{$('sayerr').textContent='';next()};au.onpause=au.onplay=mark;

// ---------- Accueil ----------
const part={l:()=>L.filter(x=>S.les[x[0]]).length/L.length,q:(k)=>{const q=Q.filter(q=>!k||q[1]===k);return q.reduce((a,q)=>a+Math.min(2,S.box[q[0]]||0)/2,0)/q.length},g:()=>G.filter(g=>S.ges[g[0]]).length/G.length};
// Progression globale : questions 50 %, leçons 30 %, gestes 20 %.
const pct=()=>Math.round(100*(part.q()*.5+part.l()*.3+part.g()*.2));
const STEP=[[0,'Je découvre'],[15,'Je prends mes marques'],[35,'Je progresse'],[60,'Je suis solide'],[85,'Je maîtrise']];
const row=(t,v,n)=>'<li><span>'+t+'</span><span class="pb"><i style="width:'+Math.round(v*100)+'%"></i></span><b>'+n+'</b></li>';
const stats=()=>{let n=0,o=S.days.includes(day())?0:1;while(S.days.includes(day(n+o)))n++;
const p=pct(),i=STEP.findLastIndex(x=>p>=x[0]),up=STEP[i+1];
$('pn').textContent=p+' %';$('pb').style.width=p+'%';$('pl').textContent=STEP[i][1]+(up?'. Prochain palier à '+up[0]+' % : « '+up[1]+' »':'. Continue pour ne rien oublier.');
const kn=Q.filter(q=>(S.box[q[0]]||0)>=2).length,ls=L.filter(x=>S.les[x[0]]).length;
$('stats').innerHTML=[[n,n>1?'jours de suite':'jour de suite'],[S.days.length,S.days.length>1?'jours de travail en tout':'jour de travail en tout'],[kn+'/'+Q.length,'questions maîtrisées']].map(x=>'<li><b>'+x[0]+'</b>'+x[1]+'</li>').join('');
// Évolution sur 14 jours : un jour sans travail garde la valeur de la veille.
let last=null;const v=[];for(let k=60;k>=0;k--){const x=S.prog[day(k)];if(x!=null)last=x;if(k<14)v.push([k,last,S.days.includes(day(k))])}
const neuf=S.neuf===day();const first=v.find(x=>x[1]!=null),gain=first?p-first[1]:0;
$('evt').textContent=neuf?'L\'appli a grandi : 24 leçons et 150 questions. Ton pourcentage a baissé, mais tu n\'as rien perdu. Il compte juste plus de choses à apprendre.':!first?'Fais une première leçon ou un quiz : ta courbe démarre aujourd\'hui.':first[0]===0?'Ta courbe démarre aujourd\'hui. Reviens demain pour la voir monter.':gain>0?'Tu as gagné '+gain+(gain>1?' points':' point')+' en '+first[0]+(first[0]>1?' jours.':' jour.'):gain<0?'Tu as perdu '+-gain+(gain<-1?' points':' point')+' : des questions sont à revoir, c\'est normal.':'Stable pour l\'instant. Un quiz suffit pour repartir.';
const top=Math.max(12,...v.map(x=>x[1]||0));$('ev').innerHTML=v.map(([k,x,w])=>{const d=new Date();d.setDate(d.getDate()-k);const h=x??0;return'<li class="'+(w?'on':'')+'"><b>'+(x!=null&&(k===0||w)?x:'')+'</b><i style="height:'+Math.max(2,Math.round(h/top*100))+'px"></i><span>'+(k?d.getDate():'Auj.')+'</span></li>'}).join('');
$('ev').setAttribute('aria-label','Progression des 14 derniers jours, aujourd\'hui '+p+' %');
$('thm').innerHTML=row('Leçons',part.l(),ls+'/'+L.length)+Object.entries(TH).map(([k,t])=>{const q=Q.filter(q=>q[1]===k);return row(t[0],part.q(k),q.filter(q=>(S.box[q[0]]||0)>=2).length+'/'+q.length)}).join('')+row('Gestes',part.g(),G.filter(g=>S.ges[g[0]]).length+'/'+G.length);
const w=Object.keys(TH).sort((a,b)=>part.q(a)-part.q(b))[0];$('weak').hidden=!S.qz.length;$('weak').dataset.k=w;$('weak').textContent='Travailler mon point faible : '+TH[w][0];
$('lq').innerHTML=S.qz.length?'<h3>Mes derniers quiz</h3><ul class="lq">'+S.qz.slice(-5).reverse().map(x=>'<li>'+esc(x[1])+' : <b>'+x[2]+' sur '+x[3]+'</b></li>').join('')+'</ul>':'';
const nx=L.find(x=>!S.les[x[0]]);$('start').textContent=nx?'Leçon du jour : '+nx[1]:'Faire mon quiz du jour'};
$('weak').onclick=e=>{const k=e.target.dataset.k;S.lv=0;location.hash='quiz';setTimeout(()=>begin(k),60)};
$('start').onclick=()=>{const nx=L.find(x=>!S.les[x[0]]);location.hash=nx?'lecons':'quiz';if(nx)setTimeout(()=>{const d=$('l-'+nx[0]);d.open=true;d.scrollIntoView({block:'start'})},80)};

// ---------- Leçons ----------
const ul=(t,a)=>a?'<h4>'+t+'</h4><ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'';
const more=k=>{const e=E[k];return e?'<details class="plus"><summary>Pour aller plus loin</summary>'+ul('Comprendre pourquoi',e.pq)+ul('Dans le détail',e.pas)+ul('Les erreurs fréquentes',e.err)+ul('Observer et transmettre',e.obs)+'<h4>Question de jury</h4><p><b>'+e.jury[0]+'</b></p><details class="rep"><summary>Voir une réponse possible</summary><p>'+e.jury[1]+'</p></details><h4>Vocabulaire</h4><dl>'+e.mots.map(m=>'<dt>'+m[0]+'</dt><dd>'+m[1]+'</dd>').join('')+'</dl></details>':''};
const lessons=op=>{let g='';$('les').innerHTML=L.map(x=>{const h=x[5]!==g?'<h3 class="grp">'+(g=x[5])+'</h3>':'';return h+'<details id="l-'+x[0]+'"'+(op===x[0]?' open':'')+'><summary>'+x[1]+'<span>'+(S.les[x[0]]?'Apprise. ':'')+x[2]+'</span></summary><ul>'+x[3].map(t=>'<li>'+t+'</li>').join('')+'</ul><div class="key"><b>À retenir.</b> '+x[4]+'</div>'+more(x[0])+'<div class="acts"><button data-l="'+x[0]+'"'+(S.les[x[0]]?'':' class="go"')+'>'+(S.les[x[0]]?'À revoir':'J\'ai appris cette leçon')+'</button>'+'<button data-say="'+x[0]+'">Écouter</button>'+'</div></details>'}).join('')};
$('v-lecons').onclick=e=>{const d=e.target.dataset;if(d.say)return say(d.say);if(d.slow){S.slow=d.slow==='1';save();rate();return mark()}if(d.stop){$('sayerr').textContent='';return hush()}if(d.l){hush();S.les[d.l]=!S.les[d.l];work();lessons(d.l)}
if(d.age){dev(+d.age)}};
const low=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const GL=Object.values(E).flatMap(e=>e.mots).sort((a,b)=>a[0].localeCompare(b[0],'fr'));
const glo=()=>{const f=low($('gq').value.trim()),a=GL.filter(m=>!f||low(m[0]+' '+m[1]).includes(f));$('gl').innerHTML=a.length?a.map(m=>'<dt>'+m[0]+'</dt><dd>'+m[1]+'</dd>').join(''):'<dd>Aucun mot trouvé.</dd>';$('gn').textContent=a.length+(a.length>1?' mots':' mot')};
$('gq').oninput=glo;
const dev=i=>{const a=DEV[i];$('ages').innerHTML=DEV.map((x,j)=>'<button data-age="'+j+'" aria-pressed="'+(i===j)+'">'+x[0]+'</button>').join('');
$('devc').innerHTML='<div>'+pose(a[1])+'</div><dl>'+['Son corps','Ses mains','Son langage','Avec les autres','Idées de jeux'].map((t,j)=>'<dt>'+t+'</dt><dd>'+a[j+2]+'</dd>').join('')+'</dl>'};

// ---------- Quiz ----------
const nb=x=>String(x).replace('.',',');
const calc=lv=>{const o=[],kg=x=>nb((x/1000).toFixed(2))+' kg',hm=x=>(x/60|0)+' h '+String(x%60).padStart(2,'0'),add=(q,g,w,e)=>o.push(['m'+o.length,'M',lv,q,[g,...w].map(String),e]);
if(lv!==3){let d=R(3,8);add('Un bébé doit boire '+d*30+' ml. À 1 dosette pour 30 ml d\'eau, combien de dosettes ?',d,[d+1,d-1],d*30+' ÷ 30 = '+d+'.');
let n=R(4,6),v=R(4,7)*30;add(n+' biberons de '+v+' ml dans la journée : quel total ?',n*v+' ml',[(n+1)*v+' ml',(n*v-30)+' ml'],n+' × '+v+' = '+n*v+' ml.');
let c=R(5,19)*100;add('Convertis '+c+' ml en litres.',nb(c/1000)+' l',[nb(c/100)+' l',nb(c/10000)+' l'],'1 litre = 1 000 ml, donc on divise par 1 000.');
let b=R(5,8)*30,r=R(1,3)*20;add('Le biberon contenait '+b+' ml, il reste '+r+' ml. Combien a-t-il bu ?',b-r+' ml',[b+r+' ml',b-r-10+' ml'],b+' − '+r+' = '+(b-r)+' ml.')}
if(lv!==1){let p=R(31,38)*100,g=R(4,9)*50;add('Un bébé pesait '+kg(p)+'. Il a pris '+g+' g. Quel est son poids ?',kg(p+g),[kg(p+g*2),kg(p-g)],p+' g + '+g+' g = '+(p+g)+' g, soit '+kg(p+g)+'.');
let s=R(12,13)*60+R(1,5)*10,t=R(3,9)*10;add('Sieste commencée à '+hm(s)+', durée '+t+' minutes. Réveil à :',hm(s+t),[hm(s+t+10),hm(s+t-20)],'On ajoute '+t+' minutes à '+hm(s)+'.')}
if(lv===3||lv===0){let u=R(2,4)*10,j=R(5,9);add('Un bébé prend '+u+' g par jour. Combien en '+j+' jours ?',u*j+' g',[u*j+u+' g',u*j-10+' g'],u+' × '+j+' = '+u*j+' g.');
let p=R(4,8)*50,q=R(1,4)*25;add('Une dose de '+p+' ml doit être bue à 50 %. Combien de ml ?',p/2+' ml',[p/4+' ml',p-50+q+' ml'],'50 %, c\'est la moitié : '+p+' ÷ 2 = '+p/2+'.');
let e=R(12,24),k=R(3,5);add(e*k+' couches pour '+e+' enfants, partagées également. Combien chacun ?',k,[k+1,k-1],e*k+' ÷ '+e+' = '+k+'.');
let a=R(20,30)*60,z=R(2,5);add('Une boîte contient '+a/60*10+' dosettes. Un bébé en utilise '+z*5+' par jour. Combien de jours complets ?',Math.floor(a/6/(z*5)),[Math.floor(a/6/(z*5))+2,Math.floor(a/6/(z*5))-2],a/6+' ÷ '+z*5+', en gardant les jours entiers.')}
// deux réponses identiques : on décale la mauvaise
o.forEach(x=>{const s=new Set();x[4]=x[4].map((t,i)=>{while(s.has(t))t=t.replace(/\d+/,n=>+n+7);s.add(t);return t})});return o};
let run=null;const LV=['Tous niveaux','Facile','Moyen','Difficile'];
const menu=()=>{run=null;$('qz').innerHTML='<h2>Que veux-tu travailler ?</h2><p>Les questions ratées reviennent en premier.</p><div class="chips">'+LV.map((t,i)=>'<button data-v="'+i+'" aria-pressed="'+(S.lv===i)+'">'+t+'</button>').join('')+'</div><div class="pick">'+Object.entries(TH).map(([k,t])=>{const q=Q.filter(q=>q[1]===k&&(!S.lv||q[2]===S.lv));return'<button data-q="'+k+'"><b>'+t[0]+'</b><span>'+t[1]+'. '+q.filter(q=>(S.box[q[0]]||0)>=2).length+' sur '+q.length+' maîtrisées</span></button>'}).join('')+'<button data-q="M"><b>Calculs</b><span>doses, poids, durées. Toujours nouveaux</span></button><button data-q="X"><b>Mélange</b><span>12 questions de tous les thèmes</span></button><button data-q="E"><b>Examen blanc</b><span>20 questions difficiles, correction à la fin</span></button></div><h2 style="margin-top:34px">Études de cas</h2><p>Une situation réelle. Tu écris ta réponse, puis tu la compares aux éléments attendus.</p><div class="pick">'+CAS.map((c,i)=>'<button data-c="'+i+'"><b>'+c[1]+'</b><span>'+(S.cas[c[0]]?S.cas[c[0]].filter(Boolean).length+' sur '+c[4].length+' éléments trouvés':'À faire')+'</span></button>').join('')+'</div>'};
const begin=k=>{const src=k==='E'?mix(Q.filter(q=>q[2]===3)).slice(0,20):k==='M'?mix(calc(S.lv)):mix(Q.filter(q=>(k==='X'||q[1]===k)&&(!S.lv||q[2]===S.lv))).sort((a,b)=>(S.box[a[0]]??.5)-(S.box[b[0]]??.5)).slice(0,k==='X'?12:8);run={k,bad:[],q:mix(src),i:0,s:0,p:pct()};ask()};
const ask=()=>{const q=run.q[run.i];run.o=mix(q[4]);$('qz').innerHTML='<div class="bar"><i style="width:'+run.i/run.q.length*100+'%"></i></div><small>Question '+(run.i+1)+' sur '+run.q.length+(run.k==='M'?'':'. '+LV[q[2]])+'</small><h3>'+q[3]+'</h3><div class="opts">'+run.o.map((o,i)=>'<button data-o="'+i+'">'+esc(o)+'</button>').join('')+'</div><div id="fb"></div><p><button class="quiet" data-m="1">Quitter le quiz</button></p>'};
$('qz').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.c!==undefined)return cas(+d.c);if(d.cs)return casOk(+d.cs-1);if(d.v){S.lv=+d.v;save();return menu()}if(d.q)return begin(d.q);if(d.m)return menu();if(d.n){run.i++;return run.i<run.q.length?ask():end()}
if(d.o){const q=run.q[run.i],ok=run.o[d.o]===q[4][0];if(ok)run.s++;if(q[1]!=='M')S.box[q[0]]=ok?Math.min(3,(S.box[q[0]]||0)+1):0;work();
if(run.k==='E'){if(!ok)run.bad.push([q,run.o[d.o]]);run.i++;return run.i<run.q.length?ask():end()}
$('qz').querySelectorAll('[data-o]').forEach(x=>{x.disabled=true;if(run.o[x.dataset.o]===q[4][0])x.className='ok';else if(x===b)x.className='no'});
$('fb').innerHTML='<div class="fb"><b>'+(ok?'Juste.':'Pas tout à fait.')+'</b> '+q[5]+'</div><button class="go" data-n="1">Continuer</button>';$('fb').lastChild.focus({preventScroll:true});$('fb').scrollIntoView({block:'nearest'})}};
const end=()=>{const k=run.k,s=run.s,t=run.q.length,p=pct(),b=run.p;S.qz.push([day(),k==='M'?'Calculs':k==='X'?'Mélange':k==='E'?'Examen blanc':TH[k][0],s,t]);S.qz=S.qz.slice(-30);work();$('qz').innerHTML='<h2>'+s+' sur '+t+'</h2><p>'+(s===t?'Sans faute. Refais-le demain pour l\'ancrer, ou monte d\'un niveau.':'Les questions ratées reviendront en premier la prochaine fois.')+'</p>'+(k==='M'?'':'<p><b>Ta progression : '+(p===b?p+' %':b+' % → '+p+' %')+'</b></p>')+run.bad.map(([q,o])=>'<div class="fb"><b>'+q[3]+'</b><br>Ta réponse : '+esc(o)+'<br>Attendu : <b>'+esc(q[4][0])+'</b><br>'+q[5]+'</div>').join('')+'<div class="acts"><button class="go" data-q="'+k+'">Recommencer</button><button data-m="1">Changer de thème</button></div>'};

// ---------- Études de cas ----------
const cas=i=>{run=null;const c=CAS[i],id='cas_'+c[0];$('qz').innerHTML='<h2>'+c[1]+'</h2><div class="fb">'+c[2]+'</div><ol>'+c[3].map(x=>'<li>'+x+'</li>').join('')+'</ol><label for="ct"><b>Ta réponse</b></label><textarea id="ct" class="big"></textarea><div class="acts"><button class="go" data-cs="'+(i+1)+'">Comparer avec les éléments attendus</button><button data-m="1">Retour</button></div>';
$('ct').value=S.txt[id]||'';$('ct').oninput=e=>{S.txt[id]=e.target.value;save()};scrollTo(0,0)};
const casOk=i=>{const c=CAS[i],a=S.cas[c[0]]||[];$('qz').innerHTML='<h2>'+c[1]+'</h2><p>Coche ce que tu avais vraiment dans ta réponse. Ce sont des repères, pas un corrigé officiel : une autre réponse bien argumentée peut être bonne.</p><h3>Ta réponse</h3><p class="mine"></p><h3>Éléments attendus</h3><div class="chk" id="cc">'+c[4].map((x,j)=>'<label><input type="checkbox" id="cc'+j+'"'+(a[j]?' checked':'')+'><span>'+x+'</span></label>').join('')+'</div><p id="cn" role="status"></p><div class="acts"><button class="go" data-c="'+i+'">Améliorer ma réponse</button><button data-m="1">Autre cas</button></div>';
$('qz').querySelector('.mine').textContent=S.txt['cas_'+c[0]]||'Tu n\'as rien écrit. Essaie d\'abord : c\'est là qu\'on progresse.';
const n=()=>{$('cn').textContent=c[4].filter((_,j)=>$('cc'+j).checked).length+' sur '+c[4].length+' éléments trouvés'};n();
$('cc').onchange=()=>{S.cas[c[0]]=c[4].map((_,j)=>$('cc'+j).checked);work();n()};scrollTo(0,0)};

// ---------- Gestes ----------
let ge=null;
const gm=()=>{ge=null;$('gz').innerHTML='<h2>Les gestes, étape par étape</h2><p>Regarde d\'abord les dessins, puis remets les étapes dans l\'ordre.</p><div class="pick">'+G.map((g,i)=>'<button data-a="'+i+'">'+pic(g[2][Math.min(2,g[2].length-1)][1])+'<b>'+g[1]+'</b><span>'+g[2].length+' étapes'+(S.ges[g[0]]?'. Réussi':'')+'</span></button>').join('')+'</div>'};
const gv=i=>{const g=G[i];$('gz').innerHTML='<h2>'+g[1]+'</h2><ol class="fig">'+g[2].map((x,j)=>'<li>'+pic(x[1])+'<span><b>'+(j+1)+'.</b> '+x[0]+'</span></li>').join('')+'</ol><div class="acts"><button class="go" data-g="'+i+'">Remettre dans l\'ordre</button><button data-b="1">Autre geste</button></div>'};
const gd=m=>{const g=G[ge.i],fin=ge.n===g[2].length;$('gz').innerHTML='<h2>'+g[1]+'</h2>'+(fin?'<div class="fb"><b>Geste complet.</b> '+(ge.e?ge.e+(ge.e>1?' erreurs':' erreur')+'. Refais-le pour un sans-faute.':'Sans erreur.')+'</div><div class="acts"><button class="go" data-g="'+ge.i+'">Refaire</button><button data-b="1">Autre geste</button></div>':'<div class="fb">'+(m||'Quelle est l\'étape '+(ge.n+1)+' sur '+g[2].length+' ?')+'</div><div class="opts two">'+ge.o.filter(x=>x>=ge.n).map(x=>'<button data-s="'+x+'">'+pic(g[2][x][1])+'<span>'+g[2][x][0]+'</span></button>').join('')+'</div>')+(ge.n?'<h3>Déjà placé</h3><ol class="done">'+g[2].slice(0,ge.n).map(x=>'<li>'+x[0]+'</li>').join('')+'</ol>':'')+(fin?'':'<button class="quiet" data-b="1">Quitter</button>')};
$('gz').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.b){gm();return scrollTo(0,0)}if(d.a){gv(+d.a);return scrollTo(0,0)}
if(d.g){ge={i:+d.g,n:0,e:0,o:mix(G[d.g][2].map((_,i)=>i))};gd();return scrollTo(0,0)}
if(+d.s===ge.n){ge.n++;if(ge.n===G[ge.i][2].length){if(!ge.e)S.ges[G[ge.i][0]]=1;work()}gd()}else{ge.e++;gd('<b>Pas encore.</b> Une autre étape vient avant.')}scrollTo(0,0)};

// ---------- Dossier ----------
$('chk').innerHTML=D.map((x,i)=>'<label><input type="checkbox" id="d'+i+'"'+(S.chk[i]?' checked':'')+'><span>'+x+'</span></label>').join('');
$('chk').onchange=e=>{S.chk[e.target.id.slice(1)]=e.target.checked;save()};
$('ate').innerHTML=Object.entries(W).map(([k,w])=>'<details id="w-'+k+'"><summary>'+w[0]+'<span>'+w[1].length+' questions, puis ton texte assemblé</span></summary>'+w[1].map(x=>'<div class="itv"><label for="t-'+x[0]+'">'+x[1]+'</label><small>'+x[2]+'</small><textarea id="t-'+x[0]+'" data-t="'+x[0]+'"></textarea></div>').join('')+'<button class="go" data-mk="'+k+'">Assembler mon texte</button><div class="itv" id="o-'+k+'" hidden><label for="t-'+k+'">Ton brouillon</label><small id="n-'+k+'"></small><textarea class="big" id="t-'+k+'" data-t="'+k+'"></textarea><button data-cp="t-'+k+'">Copier</button></div></details>').join('');
const words=t=>(t.trim().match(/\S+/g)||[]).length;
const cnt=k=>{const n=words($('t-'+k).value);$('n-'+k).textContent=n+(n>1?' mots':' mot')+'. Une page manuscrite fait environ 250 à 300 mots. Relis à voix haute, relie les phrases, puis recopie à la main.'};
const fill=()=>{document.querySelectorAll('[data-t]').forEach(t=>t.value=S.txt[t.dataset.t]||'');Object.keys(W).forEach(k=>{$('o-'+k).hidden=!S.txt[k];cnt(k)})};
$('ate').oninput=e=>{const k=e.target.dataset.t;if(!k)return;S.txt[k]=e.target.value;save();if(W[k])cnt(k)};
const copy=async(id,b)=>{const t=$(id);try{await navigator.clipboard.writeText(t.value);b.textContent='Copié'}catch(e){t.focus();t.select();b.textContent='Texte sélectionné : copie-le'}setTimeout(()=>b.textContent='Copier',2500)};
$('ate').onclick=e=>{const d=e.target.dataset;if(d.cp)return copy(d.cp,e.target);if(!d.mk)return;const k=d.mk,p=W[k][1].map(x=>(S.txt[x[0]]||'').trim()),miss=p.filter(x=>!x).length,o=$('o-'+k);
if(miss===p.length){e.target.textContent='Réponds d\'abord à une question';return setTimeout(()=>e.target.textContent='Assembler mon texte',2500)}
if(S.txt[k]&&!e.target.dataset.ok){e.target.dataset.ok=1;e.target.textContent='Remplacer mon brouillon actuel ?';return setTimeout(()=>{delete e.target.dataset.ok;e.target.textContent='Assembler mon texte'},4000)}
delete e.target.dataset.ok;e.target.textContent='Assembler mon texte';let t=p.filter(Boolean).join('\n\n');if(k==='lettre')t='Madame, Monsieur,\n\n'+t+'\n\nJe serais heureuse de vous présenter mon projet lors d\'un entretien.\n\nJe vous prie d\'agréer, Madame, Monsieur, mes salutations respectueuses.';
S.txt[k]=t;save();$('t-'+k).value=t;o.hidden=false;cnt(k);o.scrollIntoView({block:'start'})};

// ---------- Oral blanc ----------
let or=null,tk=null;const mmss=s=>(s/60|0)+':'+String(s%60).padStart(2,'0');
const om=()=>{clearInterval(tk);or=null;const h=S.oral;$('ora').innerHTML='<p>'+O.length+' questions en 15 minutes. Réponds à voix haute, debout ou assise bien droite, sans lire. À la fin, tu te notes.</p>'+(h.length?'<p><b>Tes derniers oraux :</b> '+h.slice(-5).map(x=>esc(x)+'/20').join(', ')+'</p>':'')+'<button class="go" data-o="go">Commencer l\'oral blanc</button>'};
const oq=()=>{$('ora').innerHTML='<small>Question '+(or.i+1)+' sur '+O.length+'</small><h3>'+O[or.i]+'</h3><div class="tm" id="tm"></div><p id="tq"></p><div class="acts"><button class="go" data-o="nx">'+(or.i<O.length-1?'Question suivante':'Terminer')+'</button><button data-o="st">Arrêter</button></div>';or.q=Date.now();tic()};
const tic=()=>{const r=Math.max(0,Math.round((or.end-Date.now())/1000)),q=Math.round((Date.now()-or.q)/1000);if(!r)return og();$('tm').textContent=mmss(r);$('tq').textContent=q>90?'Tu es à '+mmss(q)+' sur cette question. Conclus.':'Sur cette question : '+mmss(q)+'. Vise environ 1:30.'};
const og=()=>{clearInterval(tk);$('ora').innerHTML='<h3>Note-toi honnêtement</h3><p>De 0, pas du tout, à 4, très bien.</p>'+GR.map((g,i)=>'<div class="gr"><label for="g'+i+'">'+g+'</label><select id="g'+i+'">'+[0,1,2,3,4].map(n=>'<option'+(n===2?' selected':'')+'>'+n+'</option>').join('')+'</select></div>').join('')+'<button class="go" data-o="ok">Voir ma note</button>'};
$('ora').onclick=e=>{const a=e.target.dataset.o;if(!a)return;if(a==='go'){or={i:0,end:Date.now()+9e5};oq();tk=setInterval(tic,500)}
if(a==='nx'){or.i++;or.i<O.length?oq():og()}if(a==='st')om();
if(a==='ok'){const v=GR.map((_,i)=>+$('g'+i).value),s=v.reduce((a,b)=>a+b),w=v.indexOf(Math.min(...v));S.oral.push(s);work();om();$('ora').insertAdjacentHTML('afterbegin','<div class="fb"><b>'+s+' sur 20.</b> '+(s===20?'Fais-le maintenant devant quelqu\'un.':'À travailler en premier : « '+GR[w]+' ».')+'</div>')}};

// ---------- Sauvegarde ----------
const enc=()=>btoa(unescape(encodeURIComponent(JSON.stringify(S))));
$('bk').onclick=()=>{$('code').value=enc();$('cpb').hidden=false;$('bm').textContent='Copie ce code et envoie-le-toi, par exemple par e-mail. Il contient aussi tes textes : ne le partage pas.'};
$('cpb').onclick=e=>copy('code',e.target);
$('rs').onclick=()=>{try{const o=JSON.parse(decodeURIComponent(escape(atob($('code').value.replace(/\s/g,'')))));const n=NEW(),ob=x=>x&&typeof x==='object'&&!Array.isArray(x);
if(!ob(o)||!ob(o.box)||!ob(o.les)||!Array.isArray(o.days))throw 0;
for(const k of['les','box','ges','chk','txt'])if(ob(o[k]))n[k]=o[k];n.days=o.days.map(String);n.oral=(Array.isArray(o.oral)?o.oral:[]).map(Number);n.cv=2;if(ob(o.cas))for(const c of CAS)if(Array.isArray(o.cas[c[0]]))n.cas[c[0]]=o.cas[c[0]].map(Boolean);if(o.cv!==2)n.neuf=day();n.lv=[0,1,2,3].includes(o.lv)?o.lv:0;n.slow=o.slow===true;if(o.cv===2&&ob(o.prog))for(const k in o.prog)if(/^\d+-\d+-\d+$/.test(k)&&Number.isFinite(o.prog[k]))n.prog[k]=o.prog[k];n.qz=(Array.isArray(o.qz)?o.qz:[]).filter(x=>Array.isArray(x)&&x.length===4).map(x=>[String(x[0]),String(x[1]),+x[2]||0,+x[3]||0]);
S=n;save();D.forEach((_,i)=>$('d'+i).checked=!!S.chk[i]);fill();stats();lessons();menu();gm();om();$('bm').textContent='C\'est fait : ta progression est revenue.'}
catch(e){$('bm').textContent='Ce code n\'est pas complet. Colle-le en entier, puis réessaie. Rien n\'a été changé.'}};

// ---------- Navigation ----------
const V=['accueil','lecons','quiz','gestes','dossier'];
const route=()=>{let h=location.hash.slice(1);if(!V.includes(h))h='accueil';if(h!=='lecons')hush();V.forEach(v=>$('v-'+v).hidden=v!==h);document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo(0,0)};
addEventListener('hashchange',route);
if(pct()>0&&S.prog[day()]==null){S.prog[day()]=pct();save()}
stats();lessons();dev(0);glo();menu();gm();fill();om();mark();route();
}
