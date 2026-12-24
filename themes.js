// Calendrier des thèmes. Chaque thème s'affiche tout seul entre ses deux dates (incluses), puis disparaît.
// Pour en ajouter un : une ligne dans THEMES, avec les dates au format mois*100+jour, et sa fonction.
{
const d=new Date(),m=d.getMonth()+1,j=d.getDate(),auj=m*100+j;

const noel=()=>{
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
};

const galette=()=>{
const css=document.createElement('style');css.textContent=`
nav{background:#17235c}nav a:not([aria-current]){color:#fff}
.hero{--ink:#fff;--btn:#ffc93c;--btnt:#17235c;background:#2b3f9e;color:#fff;position:relative;overflow:hidden}
.hero .w{position:relative;z-index:1}
.hero .me{--ink:light-dark(#0f3644,#eaf6f8);color:var(--ink)}
.hero .frise{display:block;width:100%;height:30px;position:relative;z-index:1}
.gvoeu{font:700 24px/1.2 "Baloo 2","Nunito Sans",sans-serif;color:#ffc93c;margin:0 0 10px}
.gal{display:grid;grid-template-columns:minmax(0,220px) minmax(0,1fr);gap:22px;align-items:center;background:light-dark(#fff1cf,#3d3010);border-radius:20px;padding:20px;margin-bottom:32px}
.gal svg{width:100%;display:block;overflow:visible}.gal h2{font-size:26px;margin-bottom:6px}.gal p{margin-bottom:8px}
.part{cursor:pointer;transition:transform .35s,opacity .35s}.part,.part:focus,.part:focus-visible{outline:none}.part:focus-visible .bord{stroke:#2b3f9e;stroke-width:6}
.part.prise{opacity:0;pointer-events:none}
@media(max-width:560px){.gal{grid-template-columns:1fr}.gal svg{max-width:220px;margin:auto}}`;
document.body.append(css);
const hero=document.querySelector('.hero');
let fr='';for(let i=0;i<30;i++)fr+=`<path d="M${i*40} 0h40v8L${i*40+20} 26L${i*40} 8z" fill="${i%2?'#ffc93c':'#fff'}"/>`;
hero.insertAdjacentHTML('afterbegin','<svg class="frise" viewBox="0 0 1200 30" preserveAspectRatio="xMinYMin slice" aria-hidden="true">'+fr+'</svg>');
hero.querySelector('h1').insertAdjacentHTML('beforebegin','<p class="gvoeu" id="gv">C\'est la galette des rois !</p>');
// Jeu : six parts, une seule cache la fève. La fève change de place chaque jour.
const T=[['La fève','Petite et dure, elle peut étouffer un enfant ou casser une dent. Avant 3 ans, pas de fève dans sa part : on vérifie avant de servir.'],
['L\'amande','La frangipane contient des amandes et souvent de l\'œuf. En collectivité, on relit le PAI de chaque enfant allergique.'],
['Un bébé de 10 mois','La galette est trop grasse et trop sucrée pour lui. Il peut partager le moment avec un morceau de fruit bien mûr.'],
['La couronne','Papier fin, sans agrafe ni élastique autour du cou. On la retire toujours pour la sieste.'],
['Celui qui ne veut pas','Un enfant peut refuser la couronne ou la galette. On propose, on n\'insiste pas.'],
['Une activité','Décorer une couronne, dès 2 ans : gommettes, gros feutres, collage. Objectif : motricité fine, choix, fierté.']];
const K='objectif-ap-galette',jr=d.getFullYear()+'-'+m+'-'+j,fe=(j*5+m)%6;let vu={j:jr,p:[]};
try{const o=JSON.parse(localStorage.getItem(K)||'null');if(o&&o.j===jr&&Array.isArray(o.p))vu={j:jr,p:o.p.filter(x=>x>=0&&x<6)}}catch(e){}
const pt=(a,r)=>[(100+r*Math.cos(a)).toFixed(1),(100+r*Math.sin(a)).toFixed(1)].join(' ');
let g='';for(let i=0;i<6;i++){const a=i*Math.PI/3-Math.PI/2,b=a+Math.PI/3,c=a+Math.PI/6;
const arc=(o,k)=>`<path d="M100 100Q${pt(a+o,48)} ${pt(a+o+.52,88)}" fill="none" stroke="#a85f12" stroke-width="${k}" stroke-linecap="round"/>`;
g+=`<g class="part" data-p="${i}" role="button" tabindex="0" aria-label="Part ${i+1}"><clipPath id="gc${i}"><path d="M100 100L${pt(a,94)}A94 94 0 0 1 ${pt(b,94)}z"/></clipPath><g clip-path="url(#gc${i})"><circle cx="100" cy="100" r="94" fill="#d98a26"/><circle cx="100" cy="100" r="84" fill="#eeb04a"/><circle cx="100" cy="100" r="50" fill="#f4c164"/>${[-.52,-.26,0,.26,.52,.78].map(o=>arc(o,3)).join('')}<circle cx="100" cy="100" r="89" fill="none" stroke="#b56a17" stroke-width="10" stroke-dasharray="3 9"/></g><path class="bord" d="M100 100L${pt(a,94)}A94 94 0 0 1 ${pt(b,94)}z" fill="none" stroke="#fff6e0" stroke-width="3" stroke-linejoin="round"/></g>`}
const s=document.createElement('div');s.className='gal';
s.innerHTML='<svg viewBox="0 0 200 200" role="group" aria-label="Galette en six parts"><circle cx="100" cy="100" r="100" fill="#fff"/><circle cx="100" cy="100" r="97" fill="none" stroke="#2b3f9e" stroke-width="2.5"/>'+g+'</svg><div><h2>Qui aura la fève ?</h2><div id="gz2" aria-live="polite"></div></div>';
document.querySelector('#v-accueil > .w').prepend(s);
const z=s.querySelector('#gz2'),montre=i=>{s.querySelectorAll('.part').forEach(x=>{const p=vu.p.includes(+x.dataset.p);x.classList.toggle('prise',p);if(p){x.setAttribute('aria-disabled','true');x.tabIndex=-1}});
const gagne=vu.p.includes(fe);
if(i==null&&!gagne){z.innerHTML='<p>Choisis une part. Chacune cache un conseil, une seule cache la fève.</p>';return}
if(gagne){document.getElementById('gv').textContent='Vive la reine !';s.querySelectorAll('.part').forEach(x=>{x.style.pointerEvents='none';x.tabIndex=-1});
const n=vu.p.length;z.innerHTML='<p><b>Tu as la fève, tu es la reine !</b> Trouvée en '+n+(n>1?' parts.':' part.')+'</p><p><b>'+T[0][0]+'.</b> '+T[0][1]+'</p><p><small>Une nouvelle galette t\'attend demain.</small></p>'}
else{const t=T[1+vu.p.indexOf(i)%5];z.innerHTML='<p><b>'+t[0]+'.</b> '+t[1]+'</p><p>Pas de fève ici. Prends une autre part.</p>'}};
const prend=x=>{const i=+x.dataset.p;if(vu.p.includes(i)||vu.p.includes(fe))return;vu.p.push(i);try{localStorage.setItem(K,JSON.stringify(vu))}catch(e){}montre(i)};
s.querySelector('svg').addEventListener('click',e=>{const x=e.target.closest('.part');if(x)prend(x)});
s.querySelector('svg').addEventListener('keydown',e=>{if(e.key!=='Enter'&&e.key!==' ')return;const x=e.target.closest('.part');if(x){e.preventDefault();prend(x)}});
montre(vu.p.length?vu.p.at(-1):null);
};

const THEMES=[
[1224,101,noel],     // du 24 décembre au 1er janvier
[102,110,galette]];  // du 2 au 10 janvier
const t=THEMES.find(([a,b])=>a<=b?auj>=a&&auj<=b:auj>=a||auj<=b);
if(t)try{t[2]()}catch(e){console.error(e)}
}
