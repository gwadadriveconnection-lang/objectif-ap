// Thème de Noël. S'affiche du 24 décembre au 1er janvier inclus, puis disparaît tout seul.
// Pour l'enlever complètement : supprimer ce fichier et sa ligne dans index.html.
{
const d=new Date(),m=d.getMonth()+1,j=d.getDate();
if((m===12&&j>=24)||(m===1&&j===1)){
const css=document.createElement('style');css.textContent=`
nav{background:#0b5138}nav a:not([aria-current]){color:#fff}
.hero{--ink:#fff;--btn:#ffd052;--btnt:#3b0a12;background:#a3182d;color:#fff;position:relative;overflow:hidden}
.hero .w{position:relative;z-index:1}
.hero .me{--ink:light-dark(#0f3644,#eaf6f8);color:var(--ink)}
.hero .nguir{display:block;width:100%;height:46px;margin-bottom:-14px;position:relative;z-index:1}
.nguir circle{animation:nbr 2.4s ease-in-out infinite alternate}.nguir circle:nth-child(2n){animation-delay:-1.2s}.nguir circle:nth-child(3n){animation-delay:-1.8s}
@keyframes nbr{from{opacity:.45}to{opacity:1}}
.nflo{position:absolute;top:-12px;border-radius:50%;background:#fff;pointer-events:none;animation:nto linear infinite}
@keyframes nto{to{transform:translate(24px,1100px)}}
.nvoeu{font:700 24px/1.2 "Baloo 2","Nunito Sans",sans-serif;color:#ffd052;margin:0 0 10px}
.ncad{display:grid;grid-template-columns:120px minmax(0,1fr);gap:18px;align-items:center;background:light-dark(#e3f1e9,#123d2d);border-radius:20px;padding:18px;margin-bottom:32px}
.ncad svg{width:100%;display:block}.ncad h2{margin-bottom:6px;font-size:26px}.ncad p{margin-bottom:10px}
.ncad .couv{transition:transform .6s;transform-origin:20px 50px}.ncad.ouvert .couv{transform:translate(-6px,-16px) rotate(-22deg)}
@media(max-width:420px){.ncad{grid-template-columns:84px minmax(0,1fr);gap:14px;padding:16px}}`;
document.body.append(css);
const hero=document.querySelector('.hero');
// Guirlande
const co=['#ffd052','#4fc38a','#ffffff','#ff8a66','#7cc4d4'];let b='';
for(let i=0;i<24;i++){const x=25+i*50,p=((x%200)/200),y=8+Math.sin(p*Math.PI)*20;b+=`<circle cx="${x}" cy="${y+8}" r="6.5" fill="${co[i%5]}"/>`}
let fil='M0 8';for(let x=0;x<1200;x+=200)fil+=`Q${x+100} 48 ${x+200} 8`;
hero.insertAdjacentHTML('afterbegin',`<svg class="nguir" viewBox="0 0 1200 46" preserveAspectRatio="xMinYMin slice" aria-hidden="true"><path d="${fil}" fill="none" stroke="#0b5138" stroke-width="3"/><g>${b}</g></svg>`);
// Flocons, seulement si les animations sont acceptées
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)for(let i=0;i<22;i++){const f=document.createElement('i'),t=3+Math.random()*5,s=9+Math.random()*9;f.className='nflo';f.style.cssText=`left:${Math.random()*100}%;width:${t}px;height:${t}px;opacity:${.35+Math.random()*.5};animation-duration:${s}s;animation-delay:-${Math.random()*s}s`;hero.append(f)}
hero.querySelector('h1').insertAdjacentHTML('beforebegin','<p class="nvoeu">'+(m===1?'Bonne année !':j<=25?'Joyeux Nwèl !':'Joyeuses fêtes !')+'</p>');
// Un cadeau par jour : un conseil de fête utile au métier
const C={24:['Le sapin','Fixe-le bien et mets les boules fragiles en haut. Un bébé qui tient debout tire sur tout ce qui brille.'],
25:['Pour toi','Aujourd\'hui, pas de quiz obligatoire. Regarde les enfants jouer : ce qu\'ils choisissent, comment ils s\'y prennent. Observer, c\'est déjà ton futur métier.'],
26:['Les jouets neufs','Regarde l\'âge indiqué. Vérifie que les piles sont enfermées par une vis, surtout les piles boutons. Jette les plastiques et les liens.'],
27:['Le repas de fête','Pas de miel avant 1 an, pas de cacahuète entière, pas de bonbon dur pour les petits. Et aucun fond de verre d\'alcool laissé à leur portée.'],
28:['Trop de bras','Un bébé passé de bras en bras se fatigue vite. S\'il tourne la tête ou pleure, il a besoin de calme, même si toute la famille veut l\'embrasser.'],
29:['La sieste chez les autres','Même en visite : sur le dos, à plat, dans un lit vide. Jamais sur un canapé.'],
30:['Les bisous','On propose, on n\'oblige pas. Un enfant peut dire bonjour de la main. Son corps lui appartient.'],
31:['Le bruit','Pétards et musique forte : éloigne-le et protège ses oreilles. Un bébé ne peut pas dire que c\'est trop fort.'],
1:['Ta résolution','Écris une seule phrase : « Cette année, pour devenir auxiliaire de puériculture, je vais… ». Puis demande à l\'IFAP les dates d\'inscription.']}[j];
const K='objectif-ap-noel',jr=d.getFullYear()+'-'+m+'-'+j;let vu='';try{vu=localStorage.getItem(K)}catch(e){}
const w=document.querySelector('#v-accueil > .w'),s=document.createElement('div');s.className='ncad';
s.innerHTML=`<svg viewBox="0 0 120 120" aria-hidden="true"><rect x="20" y="52" width="80" height="58" rx="5" fill="#a3182d"/><rect x="53" y="52" width="14" height="58" fill="#ffd052"/><g class="couv"><rect x="14" y="38" width="92" height="18" rx="5" fill="#c42a40"/><rect x="53" y="38" width="14" height="18" fill="#ffd052"/><path d="M60 38Q36 8 30 24T60 38Q84 8 90 24T60 38z" fill="#ffd052" stroke="#d9a520" stroke-width="2"/></g></svg><div><h2>Ton cadeau du jour</h2><div id="ncz" aria-live="polite"></div></div>`;
w.prepend(s);
const z=s.querySelector('#ncz'),ouvre=()=>{s.classList.add('ouvert');z.innerHTML='<p><b>'+C[0]+'.</b> '+C[1]+'</p>'+(m===1?'':'<p><small>Un autre t\'attend demain.</small></p>')};
if(vu===jr)ouvre();else{z.innerHTML='<p>Un petit conseil de fête, à ouvrir.</p><button class="go">Ouvrir</button>';z.querySelector('button').onclick=()=>{try{localStorage.setItem(K,jr)}catch(e){}ouvre()}}
}}
