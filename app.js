{
const $=i=>document.getElementById(i),KEY='objectif-ap-v1';
const NEW=()=>({les:{},box:{},ges:{},chk:{},txt:{},days:[],oral:[],lv:0,vit:1,prog:{},qz:[],cas:{},cv:0,neuf:'',seen:{},ser:9,ex:[]});
let S=NEW();
try{S={...S,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
const day=(o=0)=>{const d=new Date();d.setDate(d.getDate()-o);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
// Contenu agrandi : le pourcentage est recalculé, la courbe repart de là.
if(S.cv<4){if(S.days.length)S.neuf=day();S.prog={};S.cv=4;save()}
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
const tete=(x,y,z)=>`<g transform="translate(${x} ${y}) scale(${z})">${hd(0,0)}</g>`;
PO.petit=l('M56 74L54 97M66 74L68 97',10,K)+l('M55 50L40 62M67 50L82 40',9)+l('M61 50V68',20,H)+tete(61,27,.8);
PO.grand=l('M56 68L52 97M66 68L70 97',9,K)+l('M54 42L40 56M68 42L84 34',8)+l('M61 42V62',19,H)+tete(61,22,.66);
PO.ado=l('M56 60L53 97M66 60L69 97',9,K)+l('M53 32L44 56M69 32L78 56',8)+l('M61 32V56',19,H)+tete(61,13,.52);
const pose=k=>`<svg viewBox="0 0 120 106" aria-hidden="true"><path d="M8 102H112" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>${PO[k]}</svg>`;

// ---------- Lecture à voix haute (fichiers enregistrés dans audio/) ----------
const au=new Audio();au.preload='none';let playing=null,queue=[];
// Vitesses : lente (95 mots/min), juste milieu (112), rapide (133).
const VIT=[1,1.18,1.4];au.preservesPitch=au.webkitPreservesPitch=true;
const rate=()=>{au.defaultPlaybackRate=au.playbackRate=VIT[S.vit]||VIT[1]};
const mark=()=>{document.querySelectorAll('[data-say]').forEach(b=>{const k=b.dataset.say,on=playing===k;b.textContent=on?(au.paused?'Reprendre':'Pause'):k==='*'?'Tout écouter':'Écouter l\'essentiel'});document.querySelectorAll('[data-vit]').forEach(b=>b.setAttribute('aria-pressed',String(S.vit===+b.dataset.vit)));$('stopall').hidden=!playing};
const hush=()=>{playing=null;queue=[];au.pause();mark()};
const fail=e=>{if(e&&e.name==='AbortError')return;hush();$('sayerr').textContent='La lecture ne démarre pas. Vérifie ta connexion Internet pour la première écoute, puis réessaie.'};
const next=()=>{const k=queue.shift();if(!k)return hush();au.src='audio/'+k+'-3.mp3';rate();$('sayerr').textContent=playing==='*'?'Leçon en cours : '+(L.find(x=>x[0]===k)||[])[1]:'';au.play().then(mark).catch(fail)};
const say=k=>{if(playing===k){if(au.paused)au.play().then(mark).catch(fail);else au.pause();return mark()}
au.pause();playing=k;queue=k==='*'?L.map(x=>x[0]):[k];next()};
au.onended=()=>{$('sayerr').textContent='';next()};au.onpause=au.onplay=mark;

const moy=()=>fr(Math.round(S.ex.reduce((a,x)=>a+x[1],0)/S.ex.length*10)/10);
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
$('stats').innerHTML=[[n,n>1?'jours de suite':'jour de suite'],[S.days.length,S.days.length>1?'jours de travail en tout':'jour de travail en tout'],[kn+'/'+Q.length,'questions maîtrisées'],...(S.ex.length?[[moy()+'/20','moyenne aux examens écrits']]:[]),...(S.oral.length?[[fr(S.oral.at(-1))+'/20','dernier oral']]:[])].map(x=>'<li><b>'+x[0]+'</b>'+x[1]+'</li>').join('');
// Évolution sur 14 jours : un jour sans travail garde la valeur de la veille.
let last=null;const v=[];for(let k=60;k>=0;k--){const x=S.prog[day(k)];if(x!=null)last=x;if(k<14)v.push([k,last,S.days.includes(day(k))])}
const neuf=S.neuf===day();const first=v.find(x=>x[1]!=null),gain=first?p-first[1]:0;
$('evt').textContent=neuf?'L\'appli a grandi : elle va maintenant de la naissance à 18 ans, avec '+L.length+' leçons et '+Q.length+' questions. Ton pourcentage a baissé, mais tu n\'as rien perdu.':!first?'Fais une première leçon ou un quiz : ta courbe démarre aujourd\'hui.':first[0]===0?'Ta courbe démarre aujourd\'hui. Reviens demain pour la voir monter.':gain>0?'Tu as gagné '+gain+(gain>1?' points':' point')+' en '+first[0]+(first[0]>1?' jours.':' jour.'):gain<0?'Tu as perdu '+-gain+(gain<-1?' points':' point')+' : des questions sont à revoir, c\'est normal.':'Stable pour l\'instant. Un quiz suffit pour repartir.';
const top=Math.max(12,...v.map(x=>x[1]||0));$('ev').innerHTML=v.map(([k,x,w])=>{const d=new Date();d.setDate(d.getDate()-k);const h=x??0;return'<li class="'+(w?'on':'')+'"><b>'+(x!=null&&(k===0||w)?x:'')+'</b><i style="height:'+Math.max(2,Math.round(h/top*100))+'px"></i><span>'+(k?d.getDate():'Auj.')+'</span></li>'}).join('');
$('ev').setAttribute('aria-label','Progression des 14 derniers jours, aujourd\'hui '+p+' %');
$('thm').innerHTML=row('Leçons',part.l(),ls+'/'+L.length)+Object.entries(TH).map(([k,t])=>{const q=Q.filter(q=>q[1]===k);return row(t[0],part.q(k),q.filter(q=>(S.box[q[0]]||0)>=2).length+'/'+q.length)}).join('')+row('Gestes',part.g(),G.filter(g=>S.ges[g[0]]).length+'/'+G.length);
const w=Object.keys(TH).filter(k=>k!=='V').sort((a,b)=>part.q(a)-part.q(b))[0];$('weak').hidden=!S.qz.length;$('weak').dataset.k=w;$('weak').textContent='Travailler mon point faible : '+TH[w][0];
$('lq').innerHTML=S.qz.length?'<h3>Mes derniers quiz</h3><ul class="lq">'+S.qz.slice(-5).reverse().map(x=>'<li>'+esc(x[1])+' : <b>'+x[2]+' sur '+x[3]+'</b></li>').join('')+'</ul>':'';
const nx=L.find(x=>!S.les[x[0]]);$('start').textContent=nx?'Leçon du jour : '+nx[1]:'Faire mon quiz du jour'};
$('weak').onclick=e=>{const k=e.target.dataset.k;S.lv=0;location.hash='quiz';setTimeout(()=>begin(k),60)};
$('start').onclick=()=>{const nx=L.find(x=>!S.les[x[0]]);location.hash=nx?'lecons':'quiz';if(nx)setTimeout(()=>{const d=$('l-'+nx[0]);d.open=true;d.scrollIntoView({block:'start'})},80)};

// ---------- Leçons ----------
const ul=(t,a)=>a?'<h4>'+t+'</h4><ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'';
const more=k=>{const e=E[k];return e?'<details class="plus"><summary>Pour aller plus loin</summary>'+ul('Comprendre pourquoi',e.pq)+ul('Dans le détail',e.pas)+ul('Les erreurs fréquentes',e.err)+ul('Observer et transmettre',e.obs)+'<h4>Question de jury</h4><p><b>'+e.jury[0]+'</b></p><details class="rep"><summary>Voir une réponse possible</summary><p>'+e.jury[1]+'</p></details><h4>Vocabulaire</h4><dl>'+e.mots.map(m=>'<dt>'+m[0]+'</dt><dd>'+m[1]+'</dd>').join('')+'</dl></details>'+src(k):''};
const src=k=>'<p><small>'+(SRC[k]?'<b>S\'appuie sur :</b> '+SRC[k].map(([n,u])=>'<a href="'+u+'">'+n+'</a>').join(', ')+'. Les conseils de posture, les exemples et la réponse de jury sont des repères rédigés pour l\'appli.':'<b>Repère général :</b> cette leçon ne s\'appuie pas sur une source officielle précise. À confirmer avec un formateur.')+'</small></p>';
const lessons=op=>{let g='';$('les').innerHTML=L.map(x=>{const h=x[5]!==g?'<h3 class="grp">'+(g=x[5])+'</h3>':'';return h+'<details id="l-'+x[0]+'"'+(op===x[0]?' open':'')+'><summary>'+x[1]+'<span>'+(S.les[x[0]]?'Apprise. ':'')+x[2]+'</span></summary><ul>'+x[3].map(t=>'<li>'+t+'</li>').join('')+'</ul><div class="key"><b>À retenir.</b> '+x[4]+'</div>'+more(x[0])+'<div class="acts"><button data-l="'+x[0]+'"'+(S.les[x[0]]?'':' class="go"')+'>'+(S.les[x[0]]?'À revoir':'J\'ai appris cette leçon')+'</button>'+'<button data-say="'+x[0]+'">Écouter</button>'+'</div></details>'}).join('')};
$('v-lecons').onclick=e=>{const d=e.target.dataset;if(d.say)return say(d.say);if(d.vit){S.vit=+d.vit;save();rate();return mark()}if(d.stop){$('sayerr').textContent='';return hush()}if(d.l){hush();S.les[d.l]=!S.les[d.l];work();lessons(d.l)}
if(d.age){dev(+d.age)}};
const low=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const GL=Object.values(E).flatMap(e=>e.mots).sort((a,b)=>a[0].localeCompare(b[0],'fr'));
const glo=()=>{const f=low($('gq').value.trim()),a=GL.filter(m=>!f||low(m[0]+' '+m[1]).includes(f));$('gl').innerHTML=a.length?a.map(m=>'<dt>'+m[0]+'</dt><dd>'+m[1]+'</dd>').join(''):'<dd>Aucun mot trouvé.</dd>';$('gn').textContent=a.length+(a.length>1?' mots':' mot')};
$('gq').oninput=glo;
const dev=i=>{const a=DEV[i];$('ages').innerHTML=DEV.map((x,j)=>'<button data-age="'+j+'" aria-pressed="'+(i===j)+'">'+x[0]+'</button>').join('');
$('devc').innerHTML='<div>'+pose(a[1])+'</div><dl>'+['Son corps','Ses mains','Son langage','Avec les autres','Idées d\'activités'].map((t,j)=>'<dt>'+t+'</dt><dd>'+a[j+2]+'</dd>').join('')+'</dl>'};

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
// Choix des questions : jamais vues d'abord, quelques ratées (pas avant 3 séries), puis les plus anciennes.
const last=q=>S.seen[q[0]]??(S.box[q[0]]!=null?0:-1);
const pick=(pool,n)=>{const p=mix(pool),un=p.filter(q=>last(q)<0),bad=p.filter(q=>last(q)>=0&&S.box[q[0]]===0&&S.ser-last(q)>=3),old=p.filter(q=>last(q)>=0&&!bad.includes(q)).sort((a,b)=>last(a)-last(b));
const o=bad.slice(0,Math.ceil(n/4));return mix([...o,...un,...old,...bad.slice(o.length)].slice(0,n))};
const n20=(s,t)=>Math.round(s/t*40)/2,fr=x=>String(x).replace('.',',');
const men=x=>x<8?'À retravailler':x<10?'Tu approches de la moyenne':x<12?'Passable':x<14?'Assez bien':x<16?'Bien':'Très bien';
let run=null,qt=null;const LV=['Tous niveaux','Facile','Moyen','Difficile'];
const menu=()=>{run=null;clearInterval(qt);$('qz').innerHTML='<h2>M\'évaluer comme à l\'examen</h2><div class="pick"><button data-q="E" class="exa"><b>Examen écrit noté</b><span>20 questions en 20 minutes, note sur 20'+(S.ex.length?'. Dernière note : '+fr(S.ex.at(-1)[1])+'/20':'')+'</span></button><button data-go="ora" class="exa"><b>Passer un oral</b><span>Le jury pose les questions à voix haute, note sur 20</span></button></div><h2 style="margin-top:34px">Que veux-tu travailler ?</h2><p>Tu vois d\'abord des questions nouvelles. Les ratées reviennent quelques séries plus tard.</p><div class="chips">'+LV.map((t,i)=>'<button data-v="'+i+'" aria-pressed="'+(S.lv===i)+'">'+t+'</button>').join('')+'</div><div class="pick">'+Object.entries(TH).map(([k,t])=>{const q=Q.filter(q=>q[1]===k&&(!S.lv||q[2]===S.lv));return'<button data-q="'+k+'"><b>'+t[0]+'</b><span>'+t[1]+'. '+q.filter(q=>(S.box[q[0]]||0)>=2).length+' sur '+q.length+' maîtrisées</span></button>'}).join('')+'<button data-q="M"><b>Calculs</b><span>doses, poids, durées. Toujours nouveaux</span></button><button data-q="X"><b>Mélange</b><span>12 questions de tous les thèmes</span></button></div><h2 style="margin-top:34px">Études de cas</h2><p>Une situation réelle. Tu écris ta réponse, puis tu la compares aux éléments attendus.</p><div class="pick">'+CAS.map((c,i)=>'<button data-c="'+i+'"><b>'+c[1]+'</b><span>'+(S.cas[c[0]]?S.cas[c[0]].filter(Boolean).length+' sur '+c[4].length+' éléments trouvés':'À faire')+'</span></button>').join('')+'</div>'};
const begin=k=>{const lv=q=>!S.lv||q[2]===S.lv;S.ser++;const src=k==='M'?mix(calc(S.lv)).slice(0,8):k==='E'?mix([...pick(Q.filter(q=>q[1]==='S'),3),...pick(Q.filter(q=>q[1]==='D'),3),...pick(Q.filter(q=>q[1]==='O'),3),...pick(Q.filter(q=>q[1]==='P'),3),...pick(Q.filter(q=>q[1]==='C'),2),...pick(Q.filter(q=>q[1]==='G'),3),...pick(Q.filter(q=>q[1]==='V'),1),...mix(calc(2)).slice(0,2)]):pick(Q.filter(q=>(k==='X'||q[1]===k)&&lv(q)),k==='X'?12:8);
if(!src.length){S.lv=0;save();return begin(k)}src.forEach(q=>{if(q[1]!=='M')S.seen[q[0]]=S.ser});save();run={k,bad:[],q:src,i:0,s:0,p:pct(),th:{}};clearInterval(qt);if(k==='E'){run.end=Date.now()+12e5;qt=setInterval(()=>{const e=$('qtm');if(!run||run.k!=='E')return clearInterval(qt);const r=Math.max(0,Math.round((run.end-Date.now())/1000));if(e)e.textContent='Temps restant : '+mmss(r);if(!r)end()},500)}ask()};
const ask=()=>{const q=run.q[run.i];run.o=mix(q[4]);$('qz').innerHTML='<div class="bar"><i style="width:'+run.i/run.q.length*100+'%"></i></div><small>Question '+(run.i+1)+' sur '+run.q.length+(run.k==='M'?'':'. '+(run.k==='E'?'':LV[q[2]]))+'</small>'+(run.k==='E'?'<p id="qtm" class="qtm"></p>':'')+'<h3>'+q[3]+'</h3><div class="opts">'+run.o.map((o,i)=>'<button data-o="'+i+'">'+esc(o)+'</button>').join('')+'</div><div id="fb"></div><p><button class="quiet" data-m="1">Quitter le quiz</button></p>'};
$('qz').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.go){location.hash='dossier';return setTimeout(()=>$(d.go).scrollIntoView({block:'start'}),80)}if(d.c!==undefined)return cas(+d.c);if(d.cs)return casOk(+d.cs-1);if(d.v){S.lv=+d.v;save();return menu()}if(d.q)return begin(d.q);if(d.m)return menu();if(d.n){run.i++;return run.i<run.q.length?ask():end()}
if(d.o){const q=run.q[run.i],ok=run.o[d.o]===q[4][0];if(ok)run.s++;const h=run.th[q[1]]??=[0,0];h[1]++;if(ok)h[0]++;if(q[1]!=='M')S.box[q[0]]=ok?Math.min(3,(S.box[q[0]]||0)+1):0;work();
if(run.k==='E'){if(!ok)run.bad.push([q,run.o[d.o]]);run.i++;return run.i<run.q.length?ask():end()}
$('qz').querySelectorAll('[data-o]').forEach(x=>{x.disabled=true;if(run.o[x.dataset.o]===q[4][0])x.className='ok';else if(x===b)x.className='no'});
$('fb').innerHTML='<div class="fb"><b>'+(ok?'Juste.':'Pas tout à fait.')+'</b> '+q[5]+'</div><button class="go" data-n="1">Continuer</button>';$('fb').lastChild.focus({preventScroll:true});$('fb').scrollIntoView({block:'nearest'})}};
const end=()=>{clearInterval(qt);const k=run.k,s=run.s,t=run.q.length,p=pct(),b=run.p;S.qz.push([day(),k==='M'?'Calculs':k==='X'?'Mélange':k==='E'?'Examen écrit':TH[k][0],s,t]);S.qz=S.qz.slice(-30);work();const no=n20(s,t);if(k==='E'){S.ex.push([day(),no]);S.ex=S.ex.slice(-30);save();stats()}$('qz').innerHTML='<h2>'+fr(no)+' sur 20</h2><p><b>'+men(no)+'.</b> '+s+(s>1?' bonnes réponses':' bonne réponse')+' sur '+t+'.</p>'+(k==='E'?(run.i<t?'<p>Le temps est écoulé : les questions sans réponse comptent zéro.</p>':'')+'<h3>Par matière</h3><ul class="thm">'+Object.entries(run.th).map(([x,h])=>row(x==='M'?'Calculs':TH[x][0],h[0]/h[1],h[0]+'/'+h[1])).join('')+'</ul>'+(S.ex.length>1?'<p>Ta moyenne sur '+S.ex.length+' examens : <b>'+moy()+'/20</b></p>':''):'')+'<p>'+(k==='E'?'Une note d\'entraînement : le vrai jury a son propre barème.':s===t?'Sans faute. Refais-le demain pour l\'ancrer, ou monte d\'un niveau.':'Les questions ratées reviendront dans quelques séries, pas tout de suite.')+'</p>'+(k==='M'?'':'<p><b>Ta progression : '+(p===b?p+' %':b+' % → '+p+' %')+'</b></p>')+run.bad.map(([q,o])=>'<div class="fb"><b>'+q[3]+'</b><br>Ta réponse : '+esc(o)+'<br>Attendu : <b>'+esc(q[4][0])+'</b><br>'+q[5]+'</div>').join('')+'<div class="acts"><button class="go" data-q="'+k+'">Recommencer</button><button data-m="1">Changer de thème</button></div>'};

// ---------- Études de cas ----------
const cas=i=>{run=null;const c=CAS[i],id='cas_'+c[0];$('qz').innerHTML='<h2>'+c[1]+'</h2><div class="fb">'+c[2]+'</div><ol>'+c[3].map(x=>'<li>'+x+'</li>').join('')+'</ol><label for="ct"><b>Ta réponse</b></label><textarea id="ct" class="big"></textarea><div class="acts"><button class="go" data-cs="'+(i+1)+'">Comparer avec les éléments attendus</button><button data-m="1">Retour</button></div>';
$('ct').value=S.txt[id]||'';$('ct').oninput=e=>{S.txt[id]=e.target.value;save()};scrollTo(0,0)};
const casOk=i=>{const c=CAS[i],a=S.cas[c[0]]||[];$('qz').innerHTML='<h2>'+c[1]+'</h2><p>Coche ce que tu avais vraiment dans ta réponse. Ce sont des repères, pas un corrigé officiel : une autre réponse bien argumentée peut être bonne.</p><h3>Ta réponse</h3><p class="mine"></p><h3>Éléments attendus</h3><div class="chk" id="cc">'+c[4].map((x,j)=>'<label><input type="checkbox" id="cc'+j+'"'+(a[j]?' checked':'')+'><span>'+x+'</span></label>').join('')+'</div><p id="cn" role="status"></p><div class="acts"><button class="go" data-c="'+i+'">Améliorer ma réponse</button><button data-m="1">Autre cas</button></div>';
$('qz').querySelector('.mine').textContent=S.txt['cas_'+c[0]]||'Tu n\'as rien écrit. Essaie d\'abord : c\'est là qu\'on progresse.';
const n=()=>{$('cn').textContent=c[4].filter((_,j)=>$('cc'+j).checked).length+' sur '+c[4].length+' éléments trouvés, soit '+fr(n20(c[4].filter((_,j)=>$('cc'+j).checked).length,c[4].length))+'/20'};n();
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
const fill=()=>{document.querySelectorAll('[data-t]').forEach(t=>t.value=S.txt[t.dataset.t]||'');Object.keys(W).forEach(k=>{$('o-'+k).hidden=!S.txt[k];cnt(k)});if($('mn'))mn2()};
const mn2=()=>mn();
$('ate').oninput=e=>{const k=e.target.dataset.t;if(!k)return;S.txt[k]=e.target.value;save();if(W[k])cnt(k)};
const copy=async(id,b)=>{const t=$(id);try{await navigator.clipboard.writeText(t.value);b.textContent='Copié'}catch(e){t.focus();t.select();b.textContent='Texte sélectionné : copie-le'}setTimeout(()=>b.textContent='Copier',2500)};
$('ate').onclick=e=>{const d=e.target.dataset;if(d.cp)return copy(d.cp,e.target);if(!d.mk)return;const k=d.mk,p=W[k][1].map(x=>(S.txt[x[0]]||'').trim()),miss=p.filter(x=>!x).length,o=$('o-'+k);
if(miss===p.length){e.target.textContent='Réponds d\'abord à une question';return setTimeout(()=>e.target.textContent='Assembler mon texte',2500)}
if(S.txt[k]&&!e.target.dataset.ok){e.target.dataset.ok=1;e.target.textContent='Remplacer mon brouillon actuel ?';return setTimeout(()=>{delete e.target.dataset.ok;e.target.textContent='Assembler mon texte'},4000)}
delete e.target.dataset.ok;e.target.textContent='Assembler mon texte';let t=p.filter(Boolean).join('\n\n');if(k==='lettre')t='Madame, Monsieur,\n\n'+t+'\n\nJe serais heureuse de vous présenter mon projet lors d\'un entretien.\n\nJe vous prie d\'agréer, Madame, Monsieur, mes salutations respectueuses.';
S.txt[k]=t;save();$('t-'+k).value=t;o.hidden=false;cnt(k);o.scrollIntoView({block:'start'})};

// ---------- Oral ----------
const mmss=s=>(s/60|0)+':'+String(s%60).padStart(2,'0');
let or=null,tk=null,rec=null,flux=null;const jv=new Audio();jv.preload='none';
const mic=()=>!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
const coupe=()=>{clearInterval(tk);jv.pause();if(rec&&rec.state!=='inactive')rec.stop();rec=null;if(flux)flux.getTracks().forEach(t=>t.stop());flux=null};
const om=()=>{coupe();if(or&&or.url)URL.revokeObjectURL(or.url);or=null;const h=S.oral;$('ora').innerHTML='<p>Le jury te pose une question à voix haute. Tu réponds à voix haute, deux minutes au plus. Tu peux t\'enregistrer, te réécouter, puis tu coches ce que tu as vraiment dit. L\'appli calcule ta note sur 20.</p>'+(h.length?'<p><b>Tes derniers oraux :</b> '+h.slice(-5).map(x=>fr(x)+'/20').join(', ')+'</p>':'')+'<div class="acts"><button class="go" data-o="5">Oral court, 5 questions</button><button data-o="10">Oral complet, 10 questions</button></div>'};
const tire=n=>{const g=t=>mix(OR.filter(q=>q[1]===t&&q[0]!=='o1'));const a=g('moi'),b=g('metier'),c=g('situ'),o=[OR[0]];while(o.length<n)for(const l of[b,c,a])if(o.length<n&&l.length)o.push(l.pop());return o};
const pose2=()=>{jv.src='audio/jury-'+or.q[or.i][0]+'.mp3';jv.play().catch(()=>{$('os').textContent='Le son n\'a pas démarré. Lis la question à l\'écran.'})};
const oq=()=>{coupe();const q=or.q[or.i];if(or.url){URL.revokeObjectURL(or.url);or.url=''}$('ora').innerHTML='<small>Question '+(or.i+1)+' sur '+or.q.length+'</small><h3>'+q[2]+'</h3><div class="acts"><button data-o="re">Réécouter la question</button></div><div class="tm" id="tm">2:00</div><p id="os" role="status">Prends quelques secondes pour réfléchir, puis lance-toi.</p><div class="acts">'+(mic()?'<button class="go" data-o="mic">Répondre et m\'enregistrer</button>':'')+'<button '+(mic()?'':'class="go" ')+'data-o="ch">Répondre sans enregistrer</button></div><p><button class="quiet" data-o="st">Arrêter l\'oral</button></p>';pose2()};
const chrono=()=>{jv.pause();const f=Date.now()+12e4;$('ora').querySelectorAll('.acts').forEach(x=>x.remove());$('os').insertAdjacentHTML('afterend','<div class="acts"><button class="go" data-o="fin">J\'ai fini de répondre</button></div>');
const t=()=>{const r=Math.max(0,Math.round((f-Date.now())/1000));$('tm').textContent=mmss(r);if(!r)bilan()};t();tk=setInterval(t,250)};
const micro=async()=>{const me=or,i=or.i;try{const s=await navigator.mediaDevices.getUserMedia({audio:true});if(or!==me||or.i!==i||!$('os')){s.getTracks().forEach(t=>t.stop());return}flux=s;const c=[],m=rec=new MediaRecorder(s);m.ondataavailable=e=>c.push(e.data);m.onstop=()=>{if(or===me&&or.i===i){or.url=URL.createObjectURL(new Blob(c,{type:m.mimeType}));const p=$('oa');if(p){p.src=or.url;p.hidden=false}}};m.start();$('os').textContent='Enregistrement en cours. Il reste sur ton téléphone et disparaît à la question suivante.'}catch(e){if(or!==me)return;$('os').textContent='Micro refusé ou indisponible. Réponds à voix haute, sans enregistrement.'}if(or===me)chrono()};
const bilan=()=>{const q=or.q[or.i];coupe();$('ora').innerHTML='<small>Question '+(or.i+1)+' sur '+or.q.length+'</small><h3>'+q[2]+'</h3><audio id="oa" controls hidden style="width:100%"></audio><p><b>Coche seulement ce que tu as vraiment dit.</b></p><div class="chk">'+q[3].map((x,j)=>'<label><input type="checkbox" id="op'+j+'"><span>'+x+'</span></label>').join('')+'</div><h3>Ta façon de parler</h3><div class="chk">'+FORME.map((x,j)=>'<label><input type="checkbox" id="of'+j+'"><span>'+x+'</span></label>').join('')+'</div><details class="rep2"><summary>Voir une piste de réponse</summary><p>'+q[4]+'</p></details><div class="acts"><button class="go" data-o="nx">'+(or.i<or.q.length-1?'Question suivante':'Voir ma note')+'</button><button data-o="again">Refaire cette question</button></div>';$('ora').scrollIntoView({block:'start'})};
// Fond 14 points, forme 6 points.
const note=()=>{const q=or.q[or.i],c=q[3].filter((_,j)=>$('op'+j).checked).length,f=FORME.filter((_,j)=>$('of'+j).checked).length;or.n.push([q,Math.round((c/q[3].length*14+f*2)*2)/2,q[3].filter((_,j)=>!$('op'+j).checked)])};
$('ora').onclick=e=>{const b=e.target.closest('[data-o]');if(!b)return;const a=b.dataset.o;
if(a==='5'||a==='10'){or={i:0,q:tire(+a),n:[],url:''};return oq()}if(a==='re')return pose2();if(a==='mic'){b.disabled=true;return micro()}if(a==='ch')return chrono();if(a==='fin')return bilan();if(a==='again')return oq();if(a==='st'||a==='menu')return om();
if(a==='nx'){note();or.i++;if(or.i<or.q.length)return oq();const v=Math.round(or.n.reduce((x,y)=>x+y[1],0)/or.n.length*2)/2,l=or.n;S.oral.push(v);S.oral=S.oral.slice(-30);work();const w=[...l].sort((x,y)=>x[1]-y[1])[0];om();$('ora').innerHTML='<h2>'+fr(v)+' sur 20</h2><p><b>'+men(v)+'.</b> Cette note dépend de ton honnêteté. Pour un avis extérieur, refais l\'oral devant quelqu\'un.</p>'+l.map(x=>'<div class="fb"><b>'+fr(x[1])+'/20.</b> '+x[0][2]+(x[2].length?'<br>À ajouter : '+x[2].join(' ; ')+'.':'')+'</div>').join('')+'<p>À retravailler en premier : <b>'+w[0][2]+'</b></p><div class="acts"><button class="go" data-o="menu">Nouvel oral</button></div>'}};
addEventListener('pagehide',coupe);

// ---------- Fiche métier et questions personnelles ----------
const paires=(a,c)=>'<dl class="'+(c||'')+'">'+a.map(x=>'<div><dt>'+x[0]+'</dt><dd>'+x[1]+'</dd></div>').join('')+'</dl>',puces=a=>'<ul>'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul>';
$('fiche').innerHTML='<h2>Ses six missions</h2>'+paires(METIER.mission,'gr2')+'<h2>Où elle travaille</h2>'+paires(METIER.lieu,'gr2')+'<h2>Une journée en crèche</h2><p><small>Un exemple : chaque structure a son organisation.</small></p>'+paires(METIER.jour,'hor')+'<h2>Avec qui elle travaille</h2>'+paires(METIER.qui,'gr2')+'<h2>Les qualités, et comment les prouver</h2>'+paires(METIER.quali,'gr2')+'<div class="gr2"><div><h2>Ce qui fait aimer ce métier</h2>'+puces(METIER.plus)+'</div><div><h2>Ce qui est difficile</h2>'+puces(METIER.moins)+'</div></div><h2>Le salaire</h2>'+puces(METIER.paie)+'<h2>Et après ?</h2>'+puces(METIER.suite)+'<h2>Y entrer</h2>'+puces(['17 ans minimum, sans diplôme exigé.','Sélection sur dossier, et entretien selon l\'école.','1 540 heures sur onze mois, moitié cours, moitié stages.','Le diplôme peut aussi s\'obtenir par la validation de l\'expérience.']);
$('mdef').textContent=METIER.def;
$('moi').innerHTML=MOI.map((x,i)=>'<div class="itv"><label for="t-moi_'+x[0]+'">'+(i+1)+'. '+x[1]+'</label><small>'+x[2]+'</small><textarea id="t-moi_'+x[0]+'" data-t="moi_'+x[0]+'"></textarea></div>').join('');
const mn=()=>{const n=MOI.filter(x=>(S.txt['moi_'+x[0]]||'').trim()).length;$('mn').textContent=n+' réponse'+(n>1?'s':'')+' sur '+MOI.length};
$('moi').oninput=e=>{const k=e.target.dataset.t;if(!k)return;S.txt[k]=e.target.value;save();mn()};
$('v-metier').addEventListener('click',e=>{const d=e.target.dataset;if(d.say)say(d.say);if(d.pq){location.hash='quiz';setTimeout(()=>{S.lv=0;begin('P')},60)}});

// ---------- Sauvegarde ----------
const enc=()=>btoa(unescape(encodeURIComponent(JSON.stringify(S))));
$('bk').onclick=()=>{$('code').value=enc();$('cpb').hidden=false;$('bm').textContent='Copie ce code et envoie-le-toi, par exemple par e-mail. Il contient aussi tes textes : ne le partage pas.'};
$('cpb').onclick=e=>copy('code',e.target);
$('rs').onclick=()=>{try{const o=JSON.parse(decodeURIComponent(escape(atob($('code').value.replace(/\s/g,'')))));const n=NEW(),ob=x=>x&&typeof x==='object'&&!Array.isArray(x);
if(!ob(o)||!ob(o.box)||!ob(o.les)||!Array.isArray(o.days))throw 0;
for(const k of['les','box','ges','chk','txt'])if(ob(o[k]))n[k]=o[k];n.days=o.days.map(String);n.oral=(Array.isArray(o.oral)?o.oral:[]).map(Number).filter(Number.isFinite);n.ex=(Array.isArray(o.ex)?o.ex:[]).filter(x=>Array.isArray(x)&&Number.isFinite(x[1])).map(x=>[String(x[0]),x[1]]);if(ob(o.seen))for(const k in o.seen)if(Number.isFinite(o.seen[k]))n.seen[k]=o.seen[k];n.ser=Number.isFinite(o.ser)?o.ser:9;n.cv=4;if(ob(o.cas))for(const c of CAS)if(Array.isArray(o.cas[c[0]]))n.cas[c[0]]=o.cas[c[0]].map(Boolean);if(o.cv!==4)n.neuf=day();n.lv=[0,1,2,3].includes(o.lv)?o.lv:0;n.vit=[0,1,2].includes(o.vit)?o.vit:1;if(o.cv===4&&ob(o.prog))for(const k in o.prog)if(/^\d+-\d+-\d+$/.test(k)&&Number.isFinite(o.prog[k]))n.prog[k]=o.prog[k];n.qz=(Array.isArray(o.qz)?o.qz:[]).filter(x=>Array.isArray(x)&&x.length===4).map(x=>[String(x[0]),String(x[1]),+x[2]||0,+x[3]||0]);
S=n;save();D.forEach((_,i)=>$('d'+i).checked=!!S.chk[i]);fill();stats();lessons();menu();gm();om();$('bm').textContent='C\'est fait : ta progression est revenue.'}
catch(e){$('bm').textContent='Ce code n\'est pas complet. Colle-le en entier, puis réessaie. Rien n\'a été changé.'}};

// ---------- Navigation ----------
const V=['accueil','metier','lecons','quiz','gestes','dossier'];
const route=()=>{let h=location.hash.slice(1);if(!V.includes(h))h='accueil';if(h!=='lecons'&&h!=='metier')hush();if(h!=='dossier'&&or)om();V.forEach(v=>$('v-'+v).hidden=v!==h);document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo(0,0)};
addEventListener('hashchange',route);
if(pct()>0&&S.prog[day()]==null){S.prog[day()]=pct();save()}
stats();lessons();dev(0);glo();menu();gm();fill();om();mark();route();
}
