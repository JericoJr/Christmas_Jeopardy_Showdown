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
  window.GAME_ART={
    'japan':flag(r(0,0,360,240,'#ffffff')+'<circle cx="180" cy="120" r="72" fill="#bc002d"/>'),
    'philippines':flag(r(0,0,360,120,'#0038a8')+r(0,120,360,120,'#ce1126')+'<polygon points="0,0 208,120 0,240" fill="#ffffff"/>'+sun(69,120)+star(19,30,13,18,'#fcd116')+star(19,210,13,-18,'#fcd116')+star(176,120,13,90,'#fcd116')),
    'france':flag(bands([['#000091',1],['#ffffff',1],['#e1000f',1]],true)),
    'germany':flag(bands([['#000000',1],['#dd0000',1],['#ffce00',1]])),
    'sweden':flag(r(0,0,360,240,'#006aa7')+r(112.5,0,45,240,'#fecc02')+r(0,96,360,48,'#fecc02')),
    'ukraine':flag(bands([['#0057b7',1],['#ffd700',1]])),
    'thailand':flag(bands([['#a51931',1],['#f4f5f8',1],['#2d2a4a',2],['#f4f5f8',1],['#a51931',1]])),
    'colombia':flag(bands([['#fcd116',2],['#003893',1],['#ce1126',1]])),
    'estonia':flag(bands([['#0072ce',1],['#000000',1],['#ffffff',1]])),
    'mauritius':flag(bands([['#ea2839',1],['#1a206d',1],['#ffd500',1],['#00a551',1]]))
  };
})();
