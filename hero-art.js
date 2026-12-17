/* Виртуалдык устакана — башкы беттин сүрөттөрү (hero art): 3 вариант.
   heroArt('bench' | 'blueprint' | 'orbit', logoSrc) → SVG сабы. Анимациялар CSSте (.ha-*). */
(function(){
const R=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const T=(x,y,s,sz,f,e='')=>`<text x="${x}" y="${y}" font-size="${sz}" fill="${f}" font-family="Inter,Segoe UI,Arial,sans-serif" ${e}>${s}</text>`;
const G=(c,e='')=>`<g ${e}>${c}</g>`;

/* ---------- жалпы градиенттер ---------- */
const DEFS=`<defs>
 <linearGradient id="haScr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b1a6e"/><stop offset=".6" stop-color="#0a1250"/><stop offset="1" stop-color="#07102e"/></linearGradient>
 <linearGradient id="haMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8ecf1"/><stop offset=".5" stop-color="#b7bec7"/><stop offset="1" stop-color="#8d96a1"/></linearGradient>
 <linearGradient id="haDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b323b"/><stop offset="1" stop-color="#14181d"/></linearGradient>
 <linearGradient id="haGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="rgba(160,190,255,.20)"/><stop offset=".45" stop-color="rgba(160,190,255,.04)"/><stop offset="1" stop-color="rgba(160,190,255,.12)"/></linearGradient>
 <linearGradient id="haDesk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a1e"/><stop offset="1" stop-color="#1b130d"/></linearGradient>
 <linearGradient id="haPrn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f9"/><stop offset="1" stop-color="#c9cfd8"/></linearGradient>
 <radialGradient id="haGlow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="rgba(255,216,74,.55)"/><stop offset="1" stop-color="rgba(255,216,74,0)"/></radialGradient>
 <radialGradient id="haBlue" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="rgba(70,110,255,.55)"/><stop offset="1" stop-color="rgba(70,110,255,0)"/></radialGradient>
 <linearGradient id="haRgb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4f7bff"/><stop offset=".5" stop-color="#b14bff"/><stop offset="1" stop-color="#2fd6ff"/></linearGradient>
 <filter id="haSh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#000" flood-opacity=".5"/></filter>
 <filter id="haSoft"><feGaussianBlur stdDeviation="6"/></filter>
 <pattern id="haGrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="rgba(180,210,255,.10)" stroke-width="1"/></pattern>
 <pattern id="haGrid5" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M100 0H0V100" fill="none" stroke="rgba(180,210,255,.22)" stroke-width="1.2"/></pattern>
</defs>`;

/* ---------- бөлүктөр ---------- */
const fan=(cx,cy,r)=>{let b='';for(let i=0;i<7;i++)b+=`<path d="M0 0C${r*.25} ${-r*.2} ${r*.55} ${-r*.55} ${r*.2} ${-r*.9}C${r*.05} ${-r*.6} ${-r*.05} ${-r*.3} 0 0Z" fill="#1d232b" transform="rotate(${i*360/7})"/>`;
  return G(C(0,0,r+5,'none','stroke="url(#haRgb)" stroke-width="4" class="ha-rgb"')+C(0,0,r,'#0d1116')+G(b,'class="ha-spin"')+C(0,0,r*.28,'#2b323b'),`transform="translate(${cx} ${cy})"`)};
const tower=(x,y,s=1)=>G(
 R(0,0,190,370,'url(#haDark)','rx="10"')+R(6,6,178,358,'#0c1015','rx="6"')+
 /* ички: плата, GPU, кулер */
 R(70,26,100,150,'#14321f','rx="4"')+R(92,50,44,44,'#8d96a1','rx="4"')+C(114,72,16,'#2b323b')+
 R(78,112,12,60,'#2f6fdf','rx="2"')+R(96,112,12,60,'#2f6fdf','rx="2"')+
 R(30,196,150,40,'#1b2027','rx="4"')+R(36,204,138,6,'#76b900')+T(40,230,'RTX',12,'#c3cad3','font-weight="800"')+
 R(16,286,160,70,'#161b21','rx="6"')+T(40,328,'PSU 750W',13,'#9aa3ac','font-weight="800"')+
 fan(36,70,22)+fan(36,130,22)+fan(36,190,22)+
 R(6,6,178,358,'url(#haGlass)','rx="6"')+`<path d="M20 12L70 12L20 120Z" fill="rgba(255,255,255,.06)"/>`+
 C(170,22,4,'#4fd08a','class="ha-blink"'),
 `transform="translate(${x} ${y}) scale(${s})" filter="url(#haSh)"`);
const monitor=(x,y,w,h,screen)=>G(
 R(w/2-18,h+10,36,56,'url(#haMetal)')+`<path d="M${w/2-90} ${h+74}h180l-14-8h-152z" fill="url(#haMetal)"/>`+
 R(0,0,w,h+14,'#0d1117','rx="12"')+R(10,10,w-20,h-6,'url(#haScr)','rx="4"')+
 `<svg x="10" y="10" width="${w-20}" height="${h-6}" viewBox="0 0 ${w-20} ${h-6}">${screen}</svg>`+
 `<path d="M10 10h${(w-20)*.45}l-${(w-20)*.3} ${h-6}h-${(w-20)*.15}z" fill="rgba(255,255,255,.04)"/>`+C(w/2,h+6,2.5,'#4fd08a'),
 `transform="translate(${x} ${y})" filter="url(#haSh)"`);
const laptop=(x,y,s,screen)=>G(
 R(0,0,300,190,'#11151a','rx="10"')+R(8,8,284,174,'#0a0f2e','rx="4"')+
 `<svg x="8" y="8" width="284" height="174" viewBox="0 0 284 174">${screen}</svg>`+
 `<path d="M-30 192h360l-22 34H-8z" fill="url(#haMetal)"/>`+`<path d="M-8 226h316l4 6H-12z" fill="#7c848e"/>`+
 (()=>{let k='';for(let r=0;r<3;r++)for(let i=0;i<13;i++)k+=R(-8+i*24+r*3,198+r*8,19,5,'#3a424b','rx="1"');return k})()+R(110,222,80,3,'#9aa3ac','rx="1.5"'),
 `transform="translate(${x} ${y}) scale(${s})" filter="url(#haSh)"`);
const printer=(x,y,s,logo)=>G(
 /* чыккан барак */
 G(R(40,-6,160,120,'#ffffff','rx="2"')+(logo?`<image href="${logo}" x="98" y="6" width="44" height="44"/>`:'')+R(62,62,116,6,'#c9d3ff','rx="3"')+R(62,76,90,6,'#dfe3e8','rx="3"')+R(62,90,104,6,'#dfe3e8','rx="3"'),'class="ha-paper"')+
 R(0,40,240,120,'url(#haPrn)','rx="14"')+R(0,40,240,22,'#dfe4ea','rx="14"')+R(30,52,180,10,'#2b323b','rx="5"')+
 R(16,120,208,34,'#e3e7ec','rx="8"')+R(170,72,50,26,'#1b2027','rx="5"')+T(178,90,'Ready',10,'#4fd08a','font-weight="700"')+
 C(150,86,5,'#4fd08a','class="ha-blink"')+C(134,86,5,'#ffb020')+T(18,100,'LaserJet',13,'#5b6573','font-weight="800"'),
 `transform="translate(${x} ${y}) scale(${s})" filter="url(#haSh)"`);
const multimeter=(x,y,s)=>G(
 R(0,0,96,170,'#ffd84a','rx="16"')+R(8,8,80,154,'#2b3138','rx="10"')+R(16,18,64,34,'#c9d6c0','rx="4"')+
 T(74,44,'12.08',18,'#15211a','text-anchor="end" font-family="Consolas,monospace" font-weight="700" class="ha-flick"')+
 C(48,96,24,'#15171a','stroke="#3a424b" stroke-width="3"')+`<line x1="48" y1="96" x2="62" y2="80" stroke="#ffd84a" stroke-width="5" stroke-linecap="round"/>`+
 C(30,146,7,'#15171a','stroke="#c3cad3" stroke-width="2"')+C(66,146,7,'#e0261d','stroke="#c3cad3" stroke-width="2"')+
 `<path d="M30 153C20 200 -30 205 -50 190" stroke="#15171a" stroke-width="5" fill="none"/><path d="M66 153C80 210 150 200 170 186" stroke="#e0261d" stroke-width="5" fill="none"/>`,
 `transform="translate(${x} ${y}) scale(${s})" filter="url(#haSh)"`);
const screwdriver=(x,y,a)=>G(R(0,-9,70,18,'#e0261d','rx="8"')+R(8,-9,6,18,'#a51b14')+R(24,-9,6,18,'#a51b14')+R(70,-3,80,6,'url(#haMetal)')+`<path d="M150 -3l12 3-12 3z" fill="#8d96a1"/>`,`transform="translate(${x} ${y}) rotate(${a})" filter="url(#haSh)"`);
const rj45=(x,y,a)=>G(`<path d="M0 0C40 10 80 -30 130 -10" stroke="#2f6fdf" stroke-width="9" fill="none" stroke-linecap="round"/>`+R(128,-24,40,28,'rgba(220,235,255,.85)','rx="4"')+
 [0,1,2,3,4,5,6,7].map(i=>R(134+i*4,-20,2.4,10,'#e0ac3c')).join(''),`transform="translate(${x} ${y}) rotate(${a})" filter="url(#haSh)"`);
const router=(x,y,s)=>G(R(0,20,170,46,'#1b1f24','rx="12"')+R(18,-40,8,64,'#15171a','rx="4"')+R(144,-40,8,64,'#15171a','rx="4"')+
 [0,1,2,3,4].map(i=>C(40+i*22,44,4.5,'#4fd08a',`class="ha-blink" style="animation-delay:${i*.27}s"`)).join(''),`transform="translate(${x} ${y}) scale(${s})" filter="url(#haSh)"`);
const rack=(x,y,s)=>{let u='';for(let i=0;i<8;i++){u+=R(10,12+i*30,120,26,i%3===2?'#1f2a38':'#232a33','rx="3"');for(let j=0;j<3;j++)u+=C(26+j*10,25+i*30,2.6,j===0?'#4fd08a':'#2f6fdf',`class="ha-blink" style="animation-delay:${(i*3+j)*.13}s"`);u+=R(70,20+i*30,50,10,'#14181d','rx="2"')}
 return G(R(0,0,140,268,'#0b0e12','rx="8"')+u,`transform="translate(${x} ${y}) scale(${s})" filter="url(#haSh)"`)};

/* экрандардын ичи */
const bootScreen=(w,h,logo)=>R(0,0,w,h,'url(#haScr)')+C(w/2,h*.42,h*.34,'url(#haBlue)')+
 (logo?`<image href="${logo}" x="${w/2-h*.2}" y="${h*.42-h*.2}" width="${h*.4}" height="${h*.4}" class="ha-pulse"/>`:'')+
 T(w/2,h*.75,'ТРК · IT УСТАКАНА',h*.075,'#ffffff','text-anchor="middle" font-weight="800" letter-spacing="2"')+
 R(w*.3,h*.83,w*.4,6,'rgba(255,255,255,.15)','rx="3"')+R(w*.3,h*.83,w*.4,6,'#ffd84a','rx="3" class="ha-load"');
const termScreen=()=>R(0,0,284,174,'#0a0f1e')+R(0,0,284,20,'#161b2e')+C(12,10,4,'#ff5f57')+C(26,10,4,'#febc2e')+C(40,10,4,'#28c840')+
 ['> ping 192.168.1.1','  Reply: time=1ms TTL=64','> nvidia-smi','  RTX 5070  41°C  12 GB','> diag --psu','  +12V  12.08 V   OK'].map((l,i)=>T(12,42+i*22,l,12.5,i%2?'#9fe6b8':'#c9d3ff',`font-family="Consolas,monospace" class="ha-type" style="animation-delay:${.4+i*.45}s"`)).join('')+
 R(12,166-6,8,3,'#ffd84a','class="ha-blink"');

/* ================= 1. Устакананын үстөлү ================= */
function bench(logo){
 return `<svg class="ha ha-bench" viewBox="0 0 1000 680" role="img" aria-label="Устакананын үстөлү: компьютер, ноутбук, принтер">${DEFS}
  ${R(0,0,1000,680,'none')}${C(520,250,330,'url(#haBlue)','opacity=".55"')}
  <path d="M40 520L960 520L1000 680L0 680Z" fill="url(#haDesk)"/><path d="M40 520L960 520" stroke="rgba(255,255,255,.10)" stroke-width="2"/>
  ${printer(36,300,.92,logo)}
  ${monitor(270,96,440,270,bootScreen(420,264,logo))}
  ${tower(750,148,1)}
  ${laptop(60,440,.78,termScreen())}
  ${multimeter(450,470,.78)}
  ${screwdriver(560,600,-8)}${rj45(640,560,6)}
  ${G(G(C(0,0,20,'url(#haGlow)')+C(0,0,5,'#ffd84a'),'class="ha-spark"'),'transform="translate(300 594)"')}
 </svg>`}

/* ================= 2. Инженердик чийме (Blueprint) ================= */
function blueprint(logo){
 const L=(d,del,e='')=>`<path d="${d}" class="ha-draw" style="animation-delay:${del}s" fill="none" stroke="#e8f0ff" stroke-width="2.2" stroke-linejoin="round" ${e}/>`;
 const dim=(x1,y1,x2,y2,lab,del,vert)=>G(`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#ffd84a" stroke-width="1.6" marker-start="url(#haArr)" marker-end="url(#haArr)"/>`+
  T(vert?x1-10:(x1+x2)/2,vert?(y1+y2)/2:y1-8,lab,14,'#ffd84a',`text-anchor="middle" font-family="Consolas,monospace" font-weight="700" ${vert?`transform="rotate(-90 ${x1-10} ${(y1+y2)/2})"`:''}`),`class="ha-fade" style="animation-delay:${del}s"`);
 const tag=(x,y,tx,ty,lab,del)=>G(`<path d="M${x} ${y}L${tx} ${ty}" stroke="#9fc3ff" stroke-width="1.4" stroke-dasharray="4 4"/>`+C(x,y,4,'#9fc3ff')+R(tx-4,ty-18,lab.length*8.4+16,26,'rgba(10,30,90,.9)','rx="5" stroke="#9fc3ff"')+T(tx+4,ty+1,lab,14,'#e8f0ff','font-weight="700"'),`class="ha-fade" style="animation-delay:${del}s"`);
 return `<svg class="ha ha-blue" viewBox="0 0 1000 680" role="img" aria-label="Инженердик чийме">${DEFS}
  <defs><marker id="haArr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 1L9 5L0 9z" fill="#ffd84a"/></marker></defs>
  ${R(0,0,1000,680,'#0b2a7a','rx="18"')}${R(0,0,1000,680,'url(#haGrid)','rx="18"')}${R(0,0,1000,680,'url(#haGrid5)','rx="18"')}
  ${R(22,22,956,636,'none','stroke="#cfe0ff" stroke-width="2" rx="6"')}
  <!-- корпус: жарылган көрүнүш -->
  ${L('M90 120h150v300h-150z',0)}${L('M240 120l40-30h150l-40 30M430 90v300l-40 30',.3)}${L('M118 150h96v120h-96z',.6)}
  ${L('M300 160h80v100h-80z',.9,'stroke-dasharray="6 5"')}${L('M300 290h110v26h-110z',1.1)}${L('M110 330h110v70h-110z',1.2)}
  ${L('M166 172a26 26 0 1 0 .1 0',1.3)}${L('M166 232a26 26 0 1 0 .1 0',1.4)}
  ${dim(90,445,240,445,'210',1.8)}${dim(65,120,65,420,'450',1.9,true)}
  ${tag(166,198,300,70,'CPU · LGA1700',2.2)}${tag(355,303,470,250,'GPU · PCIe x16',2.4)}${tag(165,365,300,470,'PSU 750W · 80+ Gold',2.6)}
  <!-- ноутбук -->
  ${L('M560 150h250v150h-250z',.5)}${L('M535 300h300l-20 32h-260z',.8)}${L('M575 165h220v120h-220z',1,'stroke-dasharray="5 4"')}
  ${dim(560,128,810,128,'15.6"',2)}${tag(790,240,845,215,'SO-DIMM · M.2',2.8)}
  <!-- принтер -->
  ${L('M560 430h240v110h-240z',.7)}${L('M590 430l10-40h160l10 40',1)}${L('M585 500h190v28h-190z',1.2)}${L('M610 390v-30h140v30',1.4,'stroke-dasharray="5 4"')}
  ${tag(780,470,830,470,'Тонер картридж',3)}
  <!-- чийме курал: циркуль -->
  ${G(G(`<path d="M0 0L-26 90M0 0L26 90" stroke="#cfd6df" stroke-width="5" stroke-linecap="round"/>`+C(0,0,9,'#ffd84a')+`<path d="M-26 90l-3 12M26 90l2 12" stroke="#cfd6df" stroke-width="3"/>`,'class="ha-swing"'),'transform="translate(470 520)"')}
  <!-- скан сызыгы -->
  ${R(22,0,956,3,'rgba(255,216,74,.55)','class="ha-scan"')}
  <!-- штамп (title block) -->
  ${G(R(0,0,330,96,'rgba(8,24,80,.92)','stroke="#cfe0ff" stroke-width="2"')+`<path d="M96 0v96M96 48h234M230 48v48" stroke="#cfe0ff" stroke-width="1.5"/>`+
   (logo?`<image href="${logo}" x="10" y="10" width="76" height="76"/>`:'')+T(108,32,'ТРК · IT УСТАКАНА',17,'#ffffff','font-weight="800"')+
   T(108,76,'Лист 1 · 1:5',14,'#cfe0ff','font-family="Consolas,monospace"')+T(242,76,'2026',14,'#ffd84a','font-family="Consolas,monospace" font-weight="700"'),
   'transform="translate(630 545)" class="ha-fade" style="animation-delay:.2s"')}
 </svg>`}

/* ================= 3. Орбита: диагностикалык борбор ================= */
function orbit(logo){
 const cx=500,cy=330;
 const nodes=[[180,150,'pc'],[500,70,'srv'],[820,150,'lap'],[860,450,'prn'],[500,590,'mm'],[140,450,'rtr']];
 const card=(x,y,k,i)=>{const ic={pc:tower(-38,-74,.4),srv:rack(-28,-70,.42),lap:laptop(-60,-50,.4,termScreen()),prn:printer(-56,-46,.46,logo),mm:multimeter(-24,-66,.6),rtr:router(-56,-10,.66)}[k];
  const lab={pc:'ПК · 750W',srv:'Сервер 2U',lap:'Ноутбук',prn:'Принтер',mm:'+12V 12.08',rtr:'Wi‑Fi 6'}[k];
  return G(G(R(-86,-88,172,176,'rgba(20,28,60,.72)','rx="22" stroke="rgba(160,190,255,.35)" stroke-width="1.5"')+ic+R(-60,58,120,24,'rgba(255,216,74,.14)','rx="12"')+T(0,75,lab,13,'#ffd84a','text-anchor="middle" font-weight="800"'),
   `class="ha-bob" style="animation-delay:${i*.6}s"`),`transform="translate(${x} ${y})"`)};
 let links='',pulses='';
 nodes.forEach(([x,y],i)=>{const d=`M${cx} ${cy}L${x} ${y}`;links+=`<path id="haL${i}" d="${d}" stroke="rgba(120,160,255,.35)" stroke-width="2" stroke-dasharray="6 8" class="ha-dash"/>`;
  pulses+=C(0,0,5,'#ffd84a',`filter="url(#haSoft)"`).replace('/>',`><animateMotion dur="${2.4+i*.3}s" repeatCount="indefinite" begin="${i*.4}s"><mpath href="#haL${i}"/></animateMotion></circle>`)+
   C(0,0,3,'#fff').replace('/>',`><animateMotion dur="${2.4+i*.3}s" repeatCount="indefinite" begin="${i*.4}s"><mpath href="#haL${i}"/></animateMotion></circle>`)});
 const chip=(x,y,s,del)=>G(R(0,0,s.length*8+26,28,'rgba(10,18,50,.85)','rx="14" stroke="rgba(79,208,138,.6)"')+C(14,14,4,'#4fd08a','class="ha-blink"')+T(24,19,s,13,'#d9ffe8','font-family="Consolas,monospace" font-weight="700"'),`transform="translate(${x} ${y})" class="ha-fade" style="animation-delay:${del}s"`);
 return `<svg class="ha ha-orbit" viewBox="0 0 1000 680" role="img" aria-label="Диагностикалык борбор">${DEFS}
  ${C(cx,cy,300,'url(#haBlue)','opacity=".6"')}
  <ellipse cx="${cx}" cy="${cy}" rx="380" ry="250" fill="none" stroke="rgba(160,190,255,.18)" stroke-width="1.5"/>
  ${links}${pulses}
  ${G(G(C(0,0,150,'none','stroke="rgba(255,216,74,.35)" stroke-width="2" stroke-dasharray="3 12"'),'class="ha-rot"'),`transform="translate(${cx} ${cy})"`)}
  ${G(G(C(0,0,128,'none','stroke="rgba(120,160,255,.55)" stroke-width="3" stroke-dasharray="40 18"'),'class="ha-rot-r"'),`transform="translate(${cx} ${cy})"`)}
  ${C(cx,cy,112,'url(#haGlow)','opacity=".55" class="ha-pulse-o"')}
  ${C(cx,cy,100,'#ffffff','filter="url(#haSh)"')}
  ${logo?`<image href="${logo}" x="${cx-96}" y="${cy-96}" width="192" height="192"/>`:''}
  ${nodes.map(([x,y,k],i)=>card(x,y,k,i)).join('')}
  ${chip(300,280,'CPU 42°C',.6)}${chip(610,250,'PING 8 ms',.9)}${chip(600,420,'RAM DDR5 2×16',1.2)}${chip(250,400,'PSU 80+ Gold',1.5)}
 </svg>`}

window.heroArt=(v,logo)=>({bench,blueprint,orbit}[v]||bench)(logo||'logo.svg');
})();
