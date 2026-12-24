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

// ---------- Outils communs aux thèmes suivants ----------
const an=d.getFullYear(),jr0=an+'-'+m+'-'+j;
// c : couleurs {nav, fond, or, sombre, carte, carteNuit} ; frise : couleurs des fanions ; pluie : couleurs des confettis ; voeu : texte
const decor=(c,frise,pluie,voeu)=>{
const css=document.createElement('style');css.textContent=`
nav{background:${c.nav}}nav a:not([aria-current]){color:#fff}
.hero{--ink:#fff;--btn:${c.or};--btnt:${c.sombre};background:${c.fond};color:#fff;position:relative;overflow:hidden}
.hero .w{position:relative;z-index:1}
.hero .me{--ink:light-dark(#0f3644,#eaf6f8);color:var(--ink)}
.hero .frise{display:block;width:100%;height:30px;position:relative;z-index:1}
.tvoeu{font:700 24px/1.2 "Baloo 2","Nunito Sans",sans-serif;color:${c.or};margin:0 0 10px}
.tconf{position:absolute;top:-14px;pointer-events:none;animation:tch linear infinite}
@keyframes tch{to{transform:translate(30px,1100px) rotate(720deg)}}
.tcar{background:light-dark(${c.carte},${c.carteNuit});border-radius:20px;padding:20px;margin-bottom:32px}
.tcar h2{font-size:26px;margin-bottom:8px}.tcar p{margin-bottom:8px}.tcar>svg{width:100%;max-width:340px;display:block;margin:0 auto 12px;overflow:visible}
.tob{cursor:pointer}.tob,.tob:focus,.tob:focus-visible{outline:none}.tob .halo{opacity:0}.tob:focus-visible .halo{opacity:1}
.tob .av,.tob .ap{transition:opacity .4s}.tob .ap{opacity:0}.tob.fait .av{opacity:0}.tob.fait .ap{opacity:1}`;
document.body.append(css);
const hero=document.querySelector('.hero');
if(frise){let f='';for(let i=0;i<30;i++)f+=`<path d="M${i*40} 0h40v6L${i*40+20} 26L${i*40} 6z" fill="${frise[i%frise.length]}"/>`;
hero.insertAdjacentHTML('afterbegin','<svg class="frise" viewBox="0 0 1200 30" preserveAspectRatio="xMinYMin slice" aria-hidden="true">'+f+'</svg>')}
hero.querySelector('h1').insertAdjacentHTML('beforebegin','<p class="tvoeu" id="tv"></p>');document.getElementById('tv').textContent=voeu;
if(pluie)confettis(pluie,24)};
const confettis=(co,n)=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const hero=document.querySelector('.hero');
for(let i=0;i<n;i++){const f=document.createElement('i'),t=5+Math.random()*6,s=8+Math.random()*8;f.className='tconf';f.style.cssText=`left:${Math.random()*100}%;width:${t}px;height:${t*(i%2?1:.5)}px;background:${co[i%co.length]};border-radius:${i%3?'1px':'50%'};opacity:.85;animation-duration:${s}s;animation-delay:-${Math.random()*s}s`;hero.append(f)}};
const carte=h=>{const e=document.createElement('div');e.className='tcar';e.innerHTML=h;document.querySelector('#v-accueil > .w').prepend(e);return e};
// Objets à toucher : objets = [x, y, dessin avant, dessin après], textes = un message par objet touché, fin(nombre) appelée quand tout est touché.
const toucher=(cle,titre,vb,fond,objets,nom,intro,textes,fin)=>{
const K='objectif-ap-'+cle;let vu=[];try{const o=JSON.parse(localStorage.getItem(K)||'null');if(o&&o.j===jr0&&Array.isArray(o.p))vu=o.p.filter(x=>x>=0&&x<objets.length)}catch(e){}
const e=carte('<svg viewBox="'+vb+'" role="group" aria-label="'+titre+'">'+fond+objets.map((o,i)=>`<g class="tob" data-i="${i}" role="button" tabindex="0" aria-label="${nom} ${i+1}" transform="translate(${o[0]} ${o[1]})"><circle class="halo" r="30" fill="none" stroke="currentColor" stroke-width="3"/><circle r="30" fill="transparent"/><g class="av">${o[2]}</g><g class="ap">${o[3]}</g></g>`).join('')+'</svg><h2>'+titre+'</h2><div class="tz" aria-live="polite"></div>'),z=e.querySelector('.tz');
const montre=()=>{e.querySelectorAll('.tob').forEach(x=>x.classList.toggle('fait',vu.includes(+x.dataset.i)));
z.innerHTML=vu.length?'<p>'+textes[(vu.length-1)%textes.length]+'</p>':'<p>'+intro+'</p>';if(vu.length===objets.length)z.insertAdjacentHTML('beforeend',fin())};
const prend=x=>{const i=+x.dataset.i;if(vu.includes(i))return;vu.push(i);try{localStorage.setItem(K,JSON.stringify({j:jr0,p:vu}))}catch(e){}montre()};
const v=e.querySelector('svg');v.addEventListener('click',q=>{const x=q.target.closest('.tob');if(x)prend(x)});
v.addEventListener('keydown',q=>{if(q.key!=='Enter'&&q.key!==' ')return;const x=q.target.closest('.tob');if(x){q.preventDefault();prend(x)}});montre()};

const carnaval=()=>{const cendres=auj===jmd(paques(an),-46),co=['#ffd23f','#ff5da2','#3fd0c9','#ffffff','#ff8a3d'];
decor({nav:'#3a1263',fond:cendres?'#2a2a33':'#7a1fa2',or:'#ffd23f',sombre:'#3a1263',carte:'#f7e6fb',carteNuit:'#3a1d4a'},cendres?['#ffffff','#111118']:co,cendres?null:co,cendres?'Vaval est parti. À l\'an prochain !':'C\'est Carnaval !');
const mas=(c1,c2)=>`<path d="M-27-8Q-14-20 0-9Q14-20 27-8Q26 14 9 12Q2 11 0 5Q-2 11-9 12Q-26 14-27-8z" fill="${c1}" stroke="#3a1263" stroke-width="2"/><ellipse cx="-12" cy="-1" rx="7" ry="5" fill="#fff"/><ellipse cx="12" cy="-1" rx="7" ry="5" fill="#fff"/><path d="M0-10Q-6-30-14-30M0-10Q0-32 0-34M0-10Q6-30 14-30" stroke="${c2}" stroke-width="5" stroke-linecap="round" fill="none"/>`,
vis='<circle r="20" fill="#a9643c"/><circle cx="-7" cy="-3" r="2.5" fill="#2b140a"/><circle cx="7" cy="-3" r="2.5" fill="#2b140a"/><path d="M-9 6Q0 16 9 6" fill="none" stroke="#2b140a" stroke-width="2.5" stroke-linecap="round"/><path d="M-18-9Q0-30 18-9" fill="#2b140a"/>';
toucher('carnaval','Qui se cache derrière ?','0 0 300 90','',[[50,50,mas('#ff5da2','#ffd23f'),vis],[150,50,mas('#3fd0c9','#ff8a3d'),vis],[250,50,mas('#ffd23f','#3fd0c9'),vis]],'Masque','Touche un masque pour voir qui le porte.',
['<b>La peur du masque.</b> Avant 3 ans, un visage caché peut terrifier : l\'enfant ne te reconnaît plus. Mets et enlève le masque devant lui.','<b>Le costume.</b> Pas de cordon autour du cou, pas de petites pièces, et un tissu léger : il fait chaud dans la foule.','<b>Le défilé.</b> De l\'eau, de l\'ombre, loin des enceintes. Et ton numéro de téléphone écrit sur un bracelet.'],
()=>'<p><small>Le maquillage : un produit pour enfant, testé avant sur un petit bout de peau, et enlevé avant la sieste.</small></p>')};

const paquesT=()=>{decor({nav:'#1d5b3a',fond:'#2f8f5b',or:'#ffe27a',sombre:'#1d4a30',carte:'#e9f7e4',carteNuit:'#1c3d2b'},['#ffe27a','#ffb3cf','#ffffff','#a5dcff'],null,'Joyeuses Pâques !');
const oeuf=(c,t)=>`<path d="M0-24C14-24 19-2 19 6A19 17 0 0 1-19 6C-19-2-14-24 0-24z" fill="${c}" stroke="#1d4a30" stroke-width="2"/><path d="M-18 2l6-6 6 6 6-6 6 6 6-6 6 6" fill="none" stroke="${t}" stroke-width="4" stroke-linejoin="round"/>`,
pou='<path d="M-19 6l6-5 6 5 6-5 6 5 6-5 8 5A19 17 0 0 1-19 6z" fill="#fff" stroke="#1d4a30" stroke-width="2"/><circle cy="-8" r="13" fill="#ffd23f"/><circle cx="-5" cy="-10" r="2" fill="#222"/><circle cx="5" cy="-10" r="2" fill="#222"/><path d="M-4-5h8l-4 6z" fill="#ff8a3d"/>';
toucher('paques','La chasse aux œufs','0 0 340 100','<path d="M0 78Q85 60 170 78T340 78V100H0z" fill="#6cc07a"/>',[[45,52,oeuf('#ffb3cf','#fff'),pou],[128,58,oeuf('#a5dcff','#ffe27a'),pou],[212,58,oeuf('#ffe27a','#ff8a3d'),pou],[295,52,oeuf('#d9b8ff','#fff'),pou]],'Œuf','Quatre œufs, quatre conseils. Touche-les.',
['<b>Les petits œufs en chocolat</b> et leur papier peuvent étouffer un petit. On compte ce qu\'on cache, et on compte ce qu\'on retrouve.','<b>La plage.</b> Un enfant dans l\'eau reste à portée de main, même avec des brassards. On désigne un adulte qui surveille, et lui seul.','<b>Le soleil.</b> Un bébé de moins d\'un an ne reste pas au soleil direct. Ombre, chapeau, tee-shirt, eau, et pas de sortie aux heures chaudes.','<b>Le matété de crabe.</b> Crustacé, épices, morceaux de carapace : pas pour un tout-petit. S\'il a une allergie connue, on suit le PAI.'],
()=>'<p><small>Tu les as tous trouvés. Bon week-end de Pâques !</small></p>')};

// 27 mai : version sobre, sans jeu ni animation.
const memoire=()=>{decor({nav:'#1a1a1a',fond:'#2b2320',or:'#f0c27a',sombre:'#2b2320',carte:'#f1e9e2',carteNuit:'#2f2723'},null,null,'27 mai. Se souvenir.');
carte('<h2>27 mai 1848</h2><p>Ce jour-là, l\'esclavage est aboli en Guadeloupe. La liberté a aussi été gagnée par celles et ceux qui ont résisté.</p><p><b>Avec les enfants.</b> Transmettre commence tôt, et sans leur faire porter ce qui n\'est pas de leur âge : un conte, une berceuse en créole, le son du ka, des livres et des poupées où chacun se reconnaît.</p>')};

const mamans=()=>{decor({nav:'#8c2350',fond:'#c94277',or:'#ffe3a3',sombre:'#5e1435',carte:'#fdeaf1',carteNuit:'#47202f'},['#ffffff','#ffe3a3','#ffc2d8'],null,'Bonne fête à toutes les mamans !');
const tige='<path d="M0 44V8M0 30Q-14 26-16 14M0 34Q14 30 16 18" stroke="#3b8f55" stroke-width="4" fill="none" stroke-linecap="round"/>',bout=tige+'<path d="M-8 8Q-10-12 0-16Q10-12 8 8z" fill="#c94277"/>',
fle=c=>tige+[0,60,120,180,240,300].map(r=>`<ellipse cy="-13" rx="8" ry="12" fill="${c}" transform="rotate(${r})"/>`).join('')+'<circle r="7" fill="#ffd23f"/>';
toucher('mamans','Un bouquet pour elles','0 0 300 110','',[[60,45,bout,fle('#e8558f')],[150,38,bout,fle('#ff9d5c')],[240,45,bout,fle('#a66be0')]],'Fleur','Touche chaque fleur pour la faire éclore.',
['<b>« Vous connaissez votre enfant. »</b> Une phrase simple, qui rend confiance à une mère inquiète.','<b>« Comment allez-vous, vous ? »</b> On demande toujours des nouvelles du bébé. Rarement de la maman.','<b>Le cadeau fabriqué.</b> Il n\'est pas obligatoire, et chaque famille est différente. L\'enfant l\'offre à la personne de son choix.'],
()=>'<p><small>Et toi, à quelle maman penses-tu aujourd\'hui ?</small></p>')};

const anniversaire=()=>{const co=['#ffd23f','#ff6f91','#5ad1c8','#ffffff','#b48bff'];
decor({nav:'#0c4a6e',fond:'#0f7ea3',or:'#ffd23f',sombre:'#0c3a52',carte:'#fff0f3',carteNuit:'#3c2230'},co,co,'Joyeux anniversaire !');
const bou=c=>`<rect x="-5" y="-4" width="10" height="32" rx="2" fill="${c}"/><path d="M0-4v-5" stroke="#444" stroke-width="2"/>`,fl=c=>bou(c)+'<path d="M0-30Q11-16 0-8Q-11-16 0-30z" fill="#ff8a3d"/><path d="M0-22Q5-14 0-9Q-5-14 0-22z" fill="#ffe27a"/>',fu=c=>bou(c)+'<path d="M0-12q-6-6 0-12t0-12" fill="none" stroke="#9aa5ab" stroke-width="2.5" stroke-linecap="round"/>';
const gat='<ellipse cx="170" cy="178" rx="140" ry="12" fill="#0f7ea3"/><rect x="50" y="112" width="240" height="62" rx="12" fill="#ff8fab"/><rect x="50" y="138" width="240" height="10" fill="#fff"/><rect x="85" y="66" width="170" height="52" rx="12" fill="#ffc2d1"/><path d="M85 80q14 16 28 0t28 0 29 0 28 0 28 0 29 0V74q0-8-10-8H95q-10 0-10 8z" fill="#fff"/>';
toucher('anniversaire','Souffle tes bougies','0 0 340 192',gat,[[110,42],[150,38],[190,38],[230,42]].map((q,i)=>[...q,fl(co[[0,2,4,1][i]]),fu(co[[0,2,4,1][i]])]),'Bougie','Fais un vœu, puis touche chaque bougie.',
['Une pour tout ce que tu as déjà appris.','Une pour les enfants que tu vas accompagner.','Une pour les jours où tu as douté et où tu as continué.','Une pour toi, tout simplement.'],
()=>{confettis(co,30);return'<p><b>Ton vœu est parti. Belle journée à toi !</b></p><p><small>Aujourd\'hui, tu as le droit de ne pas réviser.</small></p>'})};

// ---------- Dates qui changent chaque année ----------
const paques=y=>{const a=y%19,b=y/100|0,c=y%100,k=(19*a+b-(b/4|0)-((b-((b+8)/25|0)+1)/3|0)+15)%30,l=(32+2*(b%4)+2*(c/4|0)-k-c%4)%7,n=(a+11*k+22*l)/451|0,q=k+l-7*n+114;return new Date(y,(q/31|0)-1,q%31+1)};
const jmd=(x,n)=>{const e=new Date(x.getFullYear(),x.getMonth(),x.getDate()+n);return(e.getMonth()+1)*100+e.getDate()};
// Fête des mères : dernier dimanche de mai, ou premier dimanche de juin si c'est la Pentecôte.
const meres=y=>{const e=new Date(y,4,31);e.setDate(31-e.getDay());return jmd(e,0)===jmd(paques(y),49)?jmd(e,7):jmd(e,0)};
const P=paques(an);

const THEMES=[
[1224,101,noel],                   // du 24 décembre au 1er janvier
[102,110,galette],                 // du 2 au 10 janvier
[jmd(P,-57),jmd(P,-46),carnaval],  // dix jours avant Mardi gras, jusqu'au mercredi des Cendres
[jmd(P,-2),jmd(P,1),paquesT],      // du Vendredi saint au lundi de Pâques
[527,527,memoire],                 // abolition de l'esclavage en Guadeloupe
[meres(an),meres(an),mamans],      // fête des mères
[708,708,anniversaire]];
const t=THEMES.find(([a,b])=>a<=b?auj>=a&&auj<=b:auj>=a||auj<=b);
if(t)try{t[2]()}catch(e){console.error(e)}
}
