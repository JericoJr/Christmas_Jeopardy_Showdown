/*
  CHRISTMAS JEOPARDY SHOWDOWN PICTURES
  Flags for "Name That Flag", drawn in code so they stay sharp on any TV.
  Use one in questions.js with image: "art:japan". To use your own picture instead,
  upload it to the repo and write image: "images/my-photo.jpg".
*/
(function(){
  /* each flag is drawn on a 360 x 240 cloth */
  const flag=inner=>({flat:true,fx:50,fy:50,svg:`<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="400" height="300" fill="#0c2822"/><svg x="20" y="30" width="360" height="240" viewBox="0 0 360 240">${inner}</svg><rect x="20" y="30" width="360" height="240" fill="none" stroke="#fdf8ee" stroke-opacity=".35" stroke-width="2"/></svg>`});
  const r=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  /* horizontal and vertical stripes: [colour, share] */
  const bands=(list,vert)=>{const sum=list.reduce((s,b)=>s+b[1],0);let at=0;return list.map(([c,n])=>{const size=(vert?360:240)*n/sum;const o=vert?r(at,0,size+.5,240,c):r(0,at,360,size+.5,c);at+=size;return o}).join('')};
  const star=(cx,cy,R,rot,c)=>{let p='';for(let i=0;i<10;i++){const a=(rot-90+i*36)*Math.PI/180,q=i%2?R*.382:R;p+=(cx+q*Math.cos(a)).toFixed(1)+','+(cy+q*Math.sin(a)).toFixed(1)+' '}return `<polygon points="${p}" fill="${c}"/>`};
  /* the Philippine sun: eight groups of rays */
  const sun=(cx,cy)=>{let s='';for(let i=0;i<8;i++)s+=`<g transform="translate(${cx} ${cy}) rotate(${i*45})"><polygon points="-3,-18 3,-18 0,-40" fill="#fcd116"/><polygon points="-8,-17 -3,-18 -7,-34" fill="#fcd116"/><polygon points="8,-17 3,-18 7,-34" fill="#fcd116"/></g>`;return s+`<circle cx="${cx}" cy="${cy}" r="18" fill="#fcd116"/>`};
  /* a star at (cx,cy) with one point aimed at (tx,ty) */
  const aim=(cx,cy,R,tx,ty,c)=>star(cx,cy,R,Math.atan2(ty-cy,tx-cx)*180/Math.PI+90,c);
  window.GAME_ART={
    'italy':flag(bands([['#008c45',1],['#f4f9ff',1],['#cd212a',1]],true)),
    'uk':flag('<svg width="360" height="240" viewBox="0 0 60 30" preserveAspectRatio="none"><clipPath id="ukc"><path d="M30,15h30v15zv15h-30zh-30v-15zv-15h30z"/></clipPath><rect width="60" height="30" fill="#012169"/><path d="M0,0L60,30M60,0L0,30" stroke="#ffffff" stroke-width="6"/><path d="M0,0L60,30M60,0L0,30" clip-path="url(#ukc)" stroke="#c8102e" stroke-width="4"/><path d="M30,0v30M0,15h60" stroke="#ffffff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#c8102e" stroke-width="6"/></svg>'),
    'china':flag(r(0,0,360,240,'#ee1c25')+star(60,60,36,0,'#ffff00')+[[120,24],[144,48],[144,84],[120,108]].map(([x,y])=>aim(x,y,12,60,60,'#ffff00')).join('')),
    'switzerland':flag(r(0,0,360,240,'#da291c')+r(157,45,46,150,'#ffffff')+r(105,97,150,46,'#ffffff')),
    'greece':flag(bands(Array.from({length:9},(_,i)=>[i%2?'#ffffff':'#0d5eaf',1]))+r(0,0,133.3,133.8,'#0d5eaf')+r(53.3,0,26.7,133.4,'#ffffff')+r(0,53.3,133.3,26.7,'#ffffff')),
    'jamaica':flag(r(0,0,360,240,'#009b3a')+'<polygon points="0,0 180,120 0,240" fill="#000000"/><polygon points="360,0 180,120 360,240" fill="#000000"/><path d="M0 0L360 240M360 0L0 240" stroke="#fed100" stroke-width="44"/>'),
    'norway':flag(r(0,0,360,240,'#ba0c2f')+r(98.2,0,65.5,240,'#ffffff')+r(0,90,360,60,'#ffffff')+r(114.5,0,32.7,240,'#00205b')+r(0,105,360,30,'#00205b')),
    'nigeria':flag(bands([['#008751',1],['#ffffff',1],['#008751',1]],true)),
    'botswana':flag(bands([['#75aadb',9],['#ffffff',1],['#000000',4],['#ffffff',1],['#75aadb',9]])),
    'madagascar':flag(r(0,0,120,240,'#ffffff')+r(120,0,240,120,'#fc3d32')+r(120,120,240,120,'#007e3a')),
    'japan':flag(r(0,0,360,240,'#ffffff')+'<circle cx="180" cy="120" r="72" fill="#bc002d"/>'),
    'philippines':flag(r(0,0,360,120,'#0038a8')+r(0,120,360,120,'#ce1126')+'<polygon points="0,0 208,120 0,240" fill="#ffffff"/>'+sun(69,120)+star(19,30,13,18,'#fcd116')+star(19,210,13,-18,'#fcd116')+star(176,120,13,90,'#fcd116')),
    'france':flag(bands([['#000091',1],['#ffffff',1],['#e1000f',1]],true)),
    'germany':flag(bands([['#000000',1],['#dd0000',1],['#ffce00',1]])),
    'sweden':flag(r(0,0,360,240,'#006aa7')+r(112.5,0,45,240,'#fecc02')+r(0,96,360,48,'#fecc02')),
    'ukraine':flag(bands([['#0057b7',1],['#ffd700',1]])),
    'thailand':flag(bands([['#a51931',1],['#f4f5f8',1],['#2d2a4a',2],['#f4f5f8',1],['#a51931',1]])),
    'colombia':flag(bands([['#fcd116',2],['#003893',1],['#ce1126',1]])),
    'estonia':flag(bands([['#0072ce',1],['#000000',1],['#ffffff',1]])),
    'armenia':flag(bands([['#d90012',1],['#0033a0',1],['#f2a800',1]])),
    'gabon':flag(bands([['#009e60',1],['#fcd116',1],['#3a75c4',1]])),
    'sierra-leone':flag(bands([['#1eb53a',1],['#ffffff',1],['#0072c6',1]])),
    'latvia':flag(bands([['#9e3039',2],['#ffffff',1],['#9e3039',2]])),
    'russia':flag(bands([['#ffffff',1],['#0039a6',1],['#d52b1e',1]])),
    'ireland':flag(bands([['#169b62',1],['#ffffff',1],['#ff883e',1]],true)),
    'poland':flag(bands([['#ffffff',1],['#dc143c',1]])),
    'vietnam':flag(r(0,0,360,240,'#da251d')+star(180,124,72,0,'#ffff00')),
    'denmark':flag(r(0,0,360,240,'#c8102e')+r(116.8,0,38.9,240,'#ffffff')+r(0,102.9,360,34.3,'#ffffff')),
    'finland':flag(r(0,0,360,240,'#ffffff')+r(100,0,60,240,'#002f6c')+r(0,87.3,360,65.5,'#002f6c')),
    'austria':flag(bands([['#c8102e',1],['#ffffff',1],['#c8102e',1]])),
    'bangladesh':flag(r(0,0,360,240,'#006a4e')+'<circle cx="162" cy="120" r="76" fill="#f42a41"/>'),
    'hungary':flag(bands([['#ce2939',1],['#ffffff',1],['#477050',1]])),
    'ivory-coast':flag(bands([['#ff8200',1],['#ffffff',1],['#009a44',1]],true)),
    'lithuania':flag(bands([['#fdb913',1],['#006a44',1],['#c1272d',1]])),
    'somalia':flag(r(0,0,360,240,'#4189dd')+star(180,124,62,0,'#ffffff')),
    'guinea':flag(bands([['#ce1126',1],['#fcd116',1],['#009460',1]],true)),
    'benin':flag(r(0,0,144,240,'#008751')+r(144,0,216,120,'#fcd116')+r(144,120,216,120,'#e8112d')),
    'palau':flag(r(0,0,360,240,'#0099ff')+'<circle cx="157" cy="120" r="72" fill="#ffff00"/>'),
    'laos':flag(bands([['#ce1126',1],['#002868',2],['#ce1126',1]])+'<circle cx="180" cy="120" r="48" fill="#ffffff"/>'),
    'cuba':flag(bands([['#002a8f',1],['#ffffff',1],['#002a8f',1],['#ffffff',1],['#002a8f',1]])+'<polygon points="0,0 208,120 0,240" fill="#cb1515"/>'+star(69,122,38,0,'#ffffff')),
    'czechia':flag(bands([['#ffffff',1],['#d7141a',1]])+'<polygon points="0,0 180,120 0,240" fill="#11457e"/>'),
    'chile':flag(bands([['#ffffff',1],['#d52b1e',1]])+r(0,0,120,120,'#0039a6')+star(60,63,33,0,'#ffffff')),
    'ghana':flag(bands([['#ce1126',1],['#fcd116',1],['#006b3f',1]])+star(180,124,40,0,'#000000')),
    'cameroon':flag(bands([['#007a5e',1],['#ce1126',1],['#fcd116',1]],true)+star(180,124,38,0,'#fcd116')),
    'bahamas':flag(bands([['#00778b',1],['#ffc72c',1],['#00778b',1]])+'<polygon points="0,0 208,120 0,240" fill="#000000"/>'),
    'senegal':flag(bands([['#00853f',1],['#fdef42',1],['#e31b23',1]],true)+star(180,124,38,0,'#00853f')),
    'gambia':flag(bands([['#ce1126',6],['#ffffff',1],['#0c1c8c',4],['#ffffff',1],['#3a7728',6]])),
    'suriname':flag(bands([['#377e3f',2],['#ffffff',1],['#b40a2d',4],['#ffffff',1],['#377e3f',2]])+star(180,124,44,0,'#ecc81d')),
    'burkina-faso':flag(bands([['#ef2b2d',1],['#009e49',1]])+star(180,124,40,0,'#fcd116')),
    'car':flag(bands([['#003082',1],['#ffffff',1],['#289728',1],['#ffce00',1]])+r(150,0,60,240,'#d21034')+star(56,31,24,0,'#ffce00')),
    'mauritius':flag(bands([['#ea2839',1],['#1a206d',1],['#ffd500',1],['#00a551',1]]))
  };
})();
