/* Characters and sets, drawn in code. Head centre is 0,0; feet go down. */
const CAST={
 V:{w:80,h:88,aw:36,rx:41,ry:44,skin:'#a5663f',dk:'#7f4a2b',hair:'#1a1220',shirt:'#15151c'},
 S:{w:52,h:46,aw:23,rx:33,ry:40,skin:'#c98a58',dk:'#a2673b',hair:'#22141c',shirt:'#f2b04a'},
 B:{w:64,h:50,aw:28,rx:35,ry:42,skin:'#d8a074',dk:'#b27a50',hair:'#2a1710',shirt:'#f4efe9'},
 T:{w:46,h:44,aw:20,rx:32,ry:39,skin:'#b87748',dk:'#925a33',hair:'#1c1018',shirt:'#e0609a'},
 G:{w:44,h:42,aw:19,rx:32,ry:38,skin:'#a96a42',dk:'#834c2d',hair:'#1a1220',shirt:'#ffd2a0'},
 R:{w:48,h:44,aw:20,rx:32,ry:39,skin:'#dba67b',dk:'#b68055',hair:'#2b1612',shirt:'#3f57d6'},
 P:{w:62,h:60,aw:26,rx:35,ry:42,skin:'#b87a4d',dk:'#925a33',hair:'#8f8b98',shirt:'#cfd6ee'}
};
let uid=0;
function shade(hex,f){const n=parseInt(hex.slice(1),16),g=i=>Math.max(0,Math.min(255,Math.round(((n>>i)&255)*f)));return'rgb('+g(16)+','+g(8)+','+g(0)+')'}
function face(k,c,mood){
 const e='#1b1016',ex=k==='V'?15:13;let s='';
 const brow=(a,b)=>`<path d="M${-ex-8} ${-11+a}Q${-ex} ${-17+b} ${-ex+8} ${-11-a*.4+b}M${ex-8} ${-11-a*.4+b}Q${ex} ${-17+b} ${ex+8} ${-11+a}" stroke="${c.hair}" stroke-width="${'TGRM'.includes(k)?2.6:4.4}" fill="none" stroke-linecap="round"/>`;
 const open=(dx=0)=>[-ex,ex].map(x=>`<ellipse cx="${x}" cy="0" rx="6.6" ry="4.8" fill="#fff6ee"/><circle cx="${x+dx}" cy=".3" r="3.7" fill="${e}"/><circle cx="${x+dx-1.2}" cy="-1" r="1.1" fill="#fff"/>`).join('');
 const shut=`<path d="M${-ex-7} 2q7 -8 14 0M${ex-7} 2q7 -8 14 0" stroke="${e}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 const nose=`<path d="M1 3q5 9 -3 11" stroke="${c.dk}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
 const lip='#6d2b2b';
 const M={smile:brow(0,0)+open()+`<path d="M-11 22q11 10 22 0" stroke="${lip}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,
  laugh:brow(-2,-4)+shut+`<path d="M-15 19h30q-3 17 -15 17t-15 -17z" fill="#5a1a22"/><path d="M-13 19.500h26l-1.500 5h-23z" fill="#fff"/>`,
  flat:brow(0,2)+open()+`<path d="M-8 25h16" stroke="${lip}" stroke-width="3.2" stroke-linecap="round"/>`,
  worry:brow(4,1)+open()+`<path d="M-8 27q8 -6 16 0" stroke="${lip}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,
  side:brow(0,0)+open(3)+`<path d="M-7 25q9 3 15 -3" stroke="${lip}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,
  pose:brow(0,-1)+open(-2)+`<path d="M-8 24q9 5 17 -3" stroke="${lip}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`,
  down:brow(1,4)+`<path d="M${-ex-7} 2q7 5 14 0M${ex-7} 2q7 5 14 0" stroke="${e}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-7 25q7 2 14 0" stroke="${lip}" stroke-width="3" fill="none" stroke-linecap="round"/>`};
 return (M[mood]||M.smile)+nose;
}
function hairBack(k,c){return({
 T:`<path d="M-38 -6Q-42 -50 0 -51Q42 -50 39 -4L43 40Q30 50 20 40L-20 40Q-32 50 -43 40Z" fill="${c.hair}"/>`,
 G:`<path d="M24 -26Q62 -34 58 20Q54 64 40 78Q36 40 28 10Z" fill="${c.hair}"/>`,
 M:`<path d="M-52 120Q-62 -56 0 -60Q62 -56 52 120Z" fill="#7d4058"/>`,
 R:`<circle cx="4" cy="-56" r="18" fill="${c.hair}"/>`})[k]||''}
function hairFront(k,c){const h=c.hair;return({
 F:`<path d="M-36 0Q-44 -46 0 -49Q44 -46 36 0Q32 -16 26 -27Q0 -34 -26 -27Q-32 -16 -36 0Z" fill="${h}"/><path d="M-34 6Q-32 42 0 45Q32 42 34 6Q26 18 18 16Q0 12 -18 16Q-26 18 -34 6Z" fill="${h}" opacity=".5"/>`,
 M:`<path d="M-34 4Q-42 -44 0 -47Q42 -44 34 4Q28 -20 0 -34Q-28 -20 -34 4Z" fill="${h}"/><circle cy="-14" r="3.400" fill="#a52c42"/><path d="M-6 -36Q-30 -28 -35 -2M6 -36Q30 -28 35 -2" stroke="#8f8b98" stroke-width="3" fill="none"/>`,
 N:`<path d="M-35 0Q-42 -46 -6 -50Q12 -58 26 -46Q40 -36 35 0Q31 -12 28 -22Q18 -12 8 -24Q-2 -10 -14 -24Q-22 -12 -30 -18Z" fill="${h}"/>`,
 K:`<path d="M-36 -2Q-42 -46 -12 -50Q30 -56 37 -4Q34 -14 30 -24Q4 -26 -14 -38Q-26 -30 -31 -14Z" fill="${h}"/><path d="M-34 8Q-34 42 0 43Q34 42 34 8Q26 18 16 15Q0 11 -16 15Q-26 18 -34 8Z" fill="${h}" opacity=".34"/><path d="M-24 -8h20v12h-20zM4 -8h20v12h-20zM-4 -4h8" stroke="#15121c" stroke-width="2.600" fill="none"/>`,
 A:`<path d="M-36 2Q-44 -44 -2 -48Q42 -46 36 2Q32 -18 24 -28Q0 -36 -24 -28Q-32 -18 -36 2Z" fill="${h}"/><path d="M-35 4Q-36 42 0 46Q36 42 35 4Q30 13 24 14Q0 9 -24 14Q-30 13 -35 4Z" fill="${h}" opacity=".82"/><path d="M-12 21q12 -4 24 0q-2 10 -12 10t-12 -10z" fill="${c.skin}"/>`,
 D:`<path d="M-42 -12Q-50 -58 0 -62Q50 -58 42 -12Q20 -26 0 -25Q-22 -24 -42 -12Z" fill="#c2384e"/><path d="M-42 -14Q-14 -52 34 -52M-36 -34Q0 -30 42 -14M-20 -56Q20 -44 44 -24" stroke="#8d2338" stroke-width="4" fill="none"/><path d="M30 -50Q64 -40 54 20Q46 30 42 12Q44 -18 30 -50Z" fill="#a52c42"/><path d="M-13 18q13 -7 26 0q-13 3 -26 0z" fill="${h}"/>`,
 V:`<path d="M-43 -2Q-50 -50 -8 -53Q44 -58 43 -2Q38 -12 36 -24Q10 -18 -18 -30Q-34 -24 -36 -12Z" fill="${h}"/><path d="M-41 2Q-42 46 0 51Q42 46 41 2Q37 12 32 14Q18 11 0 14Q-18 11 -32 14Q-37 12 -41 2Z" fill="${h}"/><path d="M-13 21q13 -4 26 0q-2 11 -13 11t-13 -11z" fill="${c.skin}"/>`,
 S:[[-30,-22,14],[-22,-38,16],[-4,-46,18],[16,-43,17],[30,-28,14],[-12,-30,13],[8,-30,13],[35,-14,9],[-35,-10,9]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="${h}"/>`).join('')+`<path d="M-11 17q11 -5 22 0" stroke="${h}" stroke-width="2.600" fill="none" stroke-linecap="round" opacity=".7"/>`,
 B:`<path d="M-37 -4Q-44 -44 -20 -54Q10 -72 36 -50Q44 -34 37 -4Q34 -16 31 -26Q6 -24 -14 -36Q-30 -30 -32 -12Z" fill="${h}"/><path d="M-10 -52Q12 -62 30 -46" stroke="#5a3626" stroke-width="4" fill="none" stroke-linecap="round"/>`,
 T:`<path d="M-34 4Q-40 -44 2 -46Q40 -42 34 6Q28 -18 8 -32Q-16 -22 -34 4Z" fill="${h}"/>`,
 G:`<path d="M-33 0Q-40 -44 2 -45Q40 -42 33 0Q30 -18 -4 -32Q-22 -24 -33 0Z" fill="${h}"/><circle cx="31" cy="-22" r="6" fill="#ff9a94"/>`,
 R:`<path d="M-33 -4Q-38 -46 2 -46Q40 -44 33 -4Q24 -26 2 -30Q-20 -28 -33 -4Z" fill="${h}"/>`,
 P:`<path d="M-36 2Q-44 -44 -4 -46Q40 -46 36 2Q32 -16 26 -26Q0 -34 -24 -26Q-32 -16 -36 2Z" fill="${h}"/><path d="M-15 19q15 -9 30 0q-15 1 -30 0z" fill="${h}"/>`})[k]}
/* o: x,y,s,mood,shirt,tilt,l:[elbow,hand],r:[elbow,hand],hold (svg at right hand),holdL,specs,open(jacket) */
function man(k,o){
 const c={...CAST[k]},id='c'+(++uid);if(o.shirt)c.shirt=o.shirt;const w=c.w,h=c.h,a=c.aw,sl=shade(o.open||c.shirt,.82),lt=shade(c.shirt,1.14);
 const arm=(side,p)=>{const sx=side*(w-a/2),sy=92,[e,d]=p,mx=sx+(e[0]-sx)*.78,my=sy+(e[1]-sy)*.78;
  return`<path d="M${sx} ${sy}L${e}L${d}" stroke="${side>0?c.dk:c.skin}" stroke-width="${a*.68}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${d[0]}" cy="${d[1]}" r="${a*.46}" fill="${side>0?c.dk:c.skin}"/><path d="M${sx} ${sy}L${mx} ${my}" stroke="${side>0?shade(o.open||c.shirt,.7):sl}" stroke-width="${a}"  stroke-linecap="round"/>`};
 const L=o.l||[[-w-6,160],[-w+2,232]],R=o.r||[[w+6,160],[w-2,232]];
 const collar=k==='S'||k==='T'||k==='G'||o.tee||(k==='V'&&!o.shirt)
  ?`<path d="M-19 54Q0 78 19 54L15 50H-15Z" fill="${c.skin}"/><path d="M-20 54Q0 81 20 54" stroke="${sl}" stroke-width="4" fill="none"/>`
  :`<path d="M-15 50L0 84L15 50Z" fill="${c.skin}"/><path d="M-20 50L-26 62L-9 82L0 82ZM20 50L26 62L9 82L0 82Z" fill="${lt}"/><path d="M0 84V460" stroke="${sl}" stroke-width="3"/>${[104,138,172,206,240].map(y=>`<circle cx="5" cy="${y}" r="2.400" fill="${sl}"/>`).join('')}`;
 return`<g transform="translate(${o.x} ${o.y}) scale(${(o.flip?-1:1)*(o.s||1)} ${o.s||1})"><g transform="rotate(${o.tilt||0})">${hairBack(k,c)}</g>
 <clipPath id="${id}b"><path d="M${-w} 112Q${-w} 66 -18 54H18Q${w} 66 ${w} 112L${h} 460H${-h}Z"/></clipPath>
 ${o.backL?arm(-1,L):''}<path d="M-15 20H15V62H-15Z" fill="${c.dk}"/>
 <g clip-path="url(#${id}b)"><rect x="-130" y="40" width="260" height="460" fill="${c.shirt}"/><path d="M${w*.3} 40Q${w*.62} 180 ${h*.4} 480H140V40Z" fill="#000" opacity=".16"/>${o.print||''}</g>${collar}
 ${o.open?`<path d="M${-w} 112Q${-w} 66 -18 54L-34 460H${-h-4}ZM${w} 112Q${w} 66 18 54L34 460H${h+4}Z" fill="${o.open}"/>`:''}
 <g transform="rotate(${o.tilt||0})"><clipPath id="${id}h"><ellipse rx="${c.rx}" ry="${c.ry}"/></clipPath>
 <circle cx="${-c.rx}" cy="3" r="8" fill="${c.skin}"/><circle cx="${c.rx}" cy="3" r="8" fill="${c.dk}"/><ellipse rx="${c.rx}" ry="${c.ry}" fill="${c.skin}"/><path clip-path="url(#${id}h)" d="M${c.rx*.45} -60Q${c.rx*.8} 10 ${c.rx*.1} 60H60V-60Z" fill="${c.dk}" opacity=".5"/>
 ${'VAK'.includes(k)?hairFront(k,c)+face(k,c,o.mood):face(k,c,o.mood)+hairFront(k,c)}
 ${o.specs?`<path d="M-27 -7H-3V3Q-5 11 -15 11T-27 3ZM3 -7H27V3Q25 11 15 11T3 3ZM-3 -4H3" fill="#14101c" stroke="#14101c" stroke-width="2"/><path d="M-22 -3l7 0M8 -3l7 0" stroke="#7f8cff" stroke-width="2.500" stroke-linecap="round"/>`:''}</g>
 ${o.backL?'':arm(-1,L)}${o.holdL?`<g transform="translate(${L[1]})">${o.holdL}</g>`:''}${arm(1,R)}${o.hold?`<g transform="translate(${R[1]})">${o.hold}</g>`:''}</g>`}
const PROP={
 phone:`<rect x="-13" y="-26" width="26" height="46" rx="5" fill="#0b0b12"/><circle cx="-5" cy="-18" r="3" fill="#4a52d8"/>`,
 phoneLit:`<rect x="-14" y="-28" width="28" height="50" rx="5" fill="#0b0b12"/><rect x="-11" y="-24" width="22" height="42" rx="2" fill="#f1f1f3"/><rect x="-7" y="-18" width="14" height="14" rx="2" fill="#1c6b4a"/><path d="M-7 2h14M-7 8h9" stroke="#8a8a94" stroke-width="2"/>`,
 ladle:`<path d="M0 10L16 -52" stroke="#d9dcea" stroke-width="6" stroke-linecap="round"/><path d="M4 -62a15 12 0 0 1 28 4a15 13 0 0 1 -28 -4z" fill="#b8bdd4"/>`,
 knife:`<path d="M-2 4h-20" stroke="#14101c" stroke-width="8" stroke-linecap="round"/><path d="M-22 -2h-44q6 14 44 10z" fill="#d9dcea"/>`,
 jacket:`<path d="M-4 -14Q0 -34 10 -26" stroke="#d9dcea" stroke-width="4" fill="none"/><path d="M-50 2L-8 -14H10L52 2L64 120H44L40 54V150H-38V54L-42 120H-62Z" fill="#8e2f4c"/><path d="M-8 -14L1 40L10 -14Z" fill="#4e1629"/><path d="M1 40V150" stroke="#4e1629" stroke-width="4"/>`,
 card:`<rect x="-46" y="-34" width="92" height="52" rx="4" fill="#fff"/><text x="0" y="-3" font-family="Geist,Arial" font-size="17" font-weight="600" text-anchor="middle" fill="#0a0a0a">SYNERGY</text>`,
 plant:`<path d="M0 0Q-50 -60 -66 -130Q-10 -100 0 -30Q-14 -110 6 -170Q30 -100 8 -30Q24 -100 74 -120Q56 -50 4 0Z" fill="#2c8a5c"/><path d="M0 0Q-30 -70 -38 -96M4 -20Q6 -90 6 -140M4 -6Q34 -70 52 -96" stroke="#1a5f3d" stroke-width="4" fill="none"/><path d="M-36 -6H42L32 62H-26Z" fill="#e8825f"/><path d="M-40 -12H46V8H-40Z" fill="#ff9a94"/>`,
 laptop:`<path d="M-70 0H70L84 14H-84Z" fill="#b8bdd4"/><path d="M-62 -84H62V0H-62Z" fill="#22222c"/>`,
 wifi:`<path d="M-20 -14q20 -18 40 0M-12 -5q12 -10 24 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><circle cy="5" r="4" fill="#fff"/>`,
 bag:`<path d="M-30 -4H30L36 70H-36Z" fill="#f4f4f7"/><path d="M-14 -4q0 -26 14 -26t14 26" stroke="#d4d4da" stroke-width="5" fill="none"/>`
};
function win(x,y,w,h){let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="url(#sky)"/>`;const b=[.5,.72,.42,.6,.35,.66,.48];
 b.forEach((v,i)=>{const bw=w/b.length,bh=h*v*.62;s+=`<rect x="${x+i*bw}" y="${y+h-bh}" width="${bw+1}" height="${bh}" fill="${i%2?'#3b2a6e':'#4a3284'}"/>`;for(let r=0;r<bh/22-1;r++)if((i*3+r*5)%4<2)s+=`<rect x="${x+i*bw+bw*.28}" y="${y+h-bh+10+r*22}" width="${bw*.34}" height="9" fill="#ffd2a0"/>`});
 return s+`<path d="M${x+w/2} ${y}V${y+h}" stroke="#1d1850" stroke-width="7"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" stroke="#1d1850" stroke-width="10"/>`}
const DEFS=`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#8a4fb8"/><stop offset=".55" stop-color="#ff9478"/><stop offset="1" stop-color="#ffd2a0"/></linearGradient><linearGradient id="wall" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#7c55d6"/><stop offset="1" stop-color="#4a3ab0"/></linearGradient><linearGradient id="nite" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#23298c"/><stop offset="1" stop-color="#0d1140"/></linearGradient><linearGradient id="kit" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ff9478"/><stop offset="1" stop-color="#d65c98"/></linearGradient></defs>`;
const svg=(w,h,b,alt)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${alt||''}">${DEFS}${b}</svg>`;
const wall=(W,H,f='wall',fl='#241a63')=>`<rect width="${W}" height="${H}" fill="url(#${f})"/><rect y="${H*.8}" width="${W}" height="${H*.2}" fill="${fl}"/><rect y="${H*.8}" width="${W}" height="8" fill="#fff" opacity=".12"/>`;
const bulbs=(W,y)=>{let s=`<path d="M0 ${y}Q${W*.25} ${y+46} ${W*.5} ${y+8}T${W} ${y}" stroke="#1d1850" stroke-width="3" fill="none"/>`;for(let i=1;i<9;i++){const t=i/9,yy=t<.5?y+46*2*(t*2)*(1-t*2)*.98+8*(t*2)**2:y-30*2*(t*2-1)*(2-t*2)+8*(2-t*2)**2;s+=`<circle cx="${W*t}" cy="${yy+8}" r="6" fill="#ffd2a0"/>`}return s};
const GREEN='#1c7a52';
function hero(){return svg(960,720,wall(960,720)+win(40,90,230,250)+`<path d="M620 150h210v14h-210z" fill="#1d1850"/><rect x="640" y="96" width="34" height="54" rx="4" fill="#ff9a94"/><rect x="680" y="84" width="20" height="66" fill="#ffd2a0"/><rect x="704" y="92" width="18" height="58" fill="#e0609a"/><path d="M770 150q-26 -30 -20 -60q20 10 24 40q4 -40 26 -46q2 40 -18 66z" fill="#2c8a5c"/>`+bulbs(960,26)
 +man('B',{x:225,y:300,s:1.42,mood:'pose',specs:0,open:'#8e2f4c',l:[[-104,150],[-62,88]],r:[[82,160],[40,226]]})
 +man('V',{x:715,y:312,s:1.5,mood:'laugh',shirt:GREEN,l:[[-94,170],[-62,244]],r:[[104,160],[78,236]]})
 +man('S',{x:462,y:330,s:1.42,mood:'laugh',tilt:-8,l:[[-82,120],[-76,30]],holdL:PROP.ladle,r:[[92,116],[142,84]]}),'Bobby, Shubham and Vishal together in their flat')}
const W=360,H=640;
const FR=[
 ()=>wall(W,H)+win(-30,80,130,190)+man('B',{x:120,y:210,s:.95,mood:'pose',open:'#8e2f4c',l:[[-90,160],[-50,100]]})+man('S',{x:248,y:232,s:.95,mood:'pose',tilt:8,r:[[70,140],[22,50]]})
  +`<g transform="translate(182 470)"><path d="M-104 190Q-110 62 -40 44H40Q110 62 104 190Z" fill="#15151c"/><path d="M-84 78L-60 0L-20 -34M84 78L60 0L20 -34" stroke="#a5663f" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/><ellipse cy="10" rx="45" ry="50" fill="#1a1220"/><rect x="-44" y="-86" width="88" height="48" rx="7" fill="#0b0b12"/><rect x="-38" y="-81" width="76" height="38" rx="2" fill="#a88bf0"/><circle cx="-12" cy="-66" r="8" fill="#d8a074"/><path d="M-26 -43q0 -16 14 -16t14 16z" fill="#8e2f4c"/><circle cx="16" cy="-64" r="7" fill="#22141c"/><path d="M4 -43q0 -14 12 -14t12 14z" fill="#f2b04a"/></g>`,
 ()=>wall(W,H)+win(210,70,180,200)+bulbs(W,20)+man('V',{x:170,y:250,s:1.45,mood:'down',tilt:3,l:[[-84,190],[-22,186]],r:[[90,190],[24,186]],hold:PROP.phone}),
 ()=>{let s=`<rect width="360" height="640" fill="#0b0b12"/>`;const c=['#7650e0','#ff9478','#3435a8','#e0609a','#ffd2a0','#8a4fb8'];for(let i=0;i<15;i++){const x=12+(i%3)*114,y=70+Math.floor(i/3)*114;s+=`<svg x="${x}" y="${y}" width="108" height="108" viewBox="0 0 108 108"><rect width="108" height="108" rx="8" fill="${c[(i*5+1)%6]}"/>${i===7?`<path d="M10 120Q0 40 42 22Q88 14 92 60L96 120Z" fill="#a5663f"/><path d="M34 50Q36 30 56 30Q74 32 74 52Q54 44 34 50Z" fill="#e9b998"/>`:man(i%2?'B':'S',{x:i%3?56:50,y:46,s:.66,mood:['pose','laugh','smile'][i%3],tilt:(i%5-2)*6,specs:i===5||i===9,open:i%4===1?'#8e2f4c':0})}</svg>`}return s+`<text x="16" y="46" font-family="Geist,Arial" font-size="24" fill="#fff">4,212 photos</text>`},
 ()=>wall(W,H)+`<rect x="196" y="60" width="200" height="460" fill="#2b1f70"/><path d="M196 200h200M196 330h200" stroke="#1d1850" stroke-width="9"/>${[0,1,2,3].map(i=>`<rect x="236" y="${184-i*18}" width="100" height="15" rx="5" fill="#15151c"/>`).join('')}<path d="M222 210v90M252 210v100M282 210v86M316 210v96" stroke-width="22" stroke="#f2b04a"/><path d="M252 210v100" stroke-width="22" stroke="#e0609a"/><path d="M316 210v96" stroke-width="22" stroke="#f4efe9"/>`+man('V',{x:272,y:330,s:1.14,mood:'smile'})+man('B',{x:78,y:270,s:1.06,mood:'worry',r:[[80,166],[92,86]],hold:`<g transform="scale(.72)">${PROP.jacket}</g>`}),
 ()=>wall(W,H)+win(-20,70,150,180)+man('V',{x:262,y:250,s:1.14,mood:'side',flip:1})+man('S',{x:62,y:330,s:1,mood:'down',l:[[-40,170],[10,196]]})+man('B',{x:180,y:390,s:1.08,mood:'pose',l:[[-76,140],[-18,150]],r:[[76,140],[26,140]],hold:PROP.phoneLit}),
 ()=>wall(W,H,'kit','#8a2f62')+`<path d="M0 90h360" stroke="#8a2f62" stroke-width="10"/><path d="M50 90v44M100 90v30M150 90v50" stroke="#6b224d" stroke-width="6"/><circle cx="50" cy="156" r="24" fill="#6b224d"/><circle cx="150" cy="160" r="20" fill="#6b224d"/>`+man('S',{x:88,y:270,s:1.06,mood:'flat',r:[[62,160],[44,206]],hold:PROP.knife})+man('V',{x:248,y:238,s:1.2,mood:'down',l:[[-86,170],[-50,222]]})+`<rect y="500" width="360" height="140" fill="#3b2a6e"/><rect y="500" width="360" height="12" fill="#ffd2a0"/><path d="M176 428h120v60q0 14 -14 14h-92q-14 0 -14 -14z" fill="#22222c"/><path d="M166 436h140" stroke="#5a5a6c" stroke-width="9" stroke-linecap="round"/><path d="M206 416q-10 -18 2 -34M244 414q-10 -18 2 -34" stroke="#fff" opacity=".5" stroke-width="5" fill="none" stroke-linecap="round"/>`,
 ()=>wall(W,H)+`<rect x="98" y="50" width="200" height="470" fill="#ffd2a0"/><rect x="98" y="50" width="200" height="470" fill="none" stroke="#1d1850" stroke-width="12"/>`+man('V',{x:198,y:230,s:1.34,mood:'smile',shirt:GREEN,l:[[-118,138],[-112,56]],r:[[118,138],[112,56]]}),
 ()=>wall(W,H)+bulbs(W,40)+man('V',{x:184,y:250,s:1.36,mood:'flat',shirt:GREEN})+`<g transform="translate(182 470) scale(1.7)">${PROP.plant}</g>`,
 ()=>wall(W,H)+win(-50,80,150,190)+man('S',{x:86,y:300,s:1,mood:'laugh',tilt:-12,l:[[-62,120],[-36,30]],holdL:PROP.ladle})+man('V',{x:228,y:270,s:1.34,mood:'laugh',shirt:GREEN,tilt:7,r:[[90,190],[30,200]],hold:PROP.phone})+`<rect x="232" y="26" width="104" height="138" rx="12" fill="#ffd2a0"/><svg x="232" y="26" width="104" height="138" viewBox="0 0 104 138">${man('G',{x:52,y:62,s:.84,mood:'smile',shirt:'#3f57d6'})}</svg><rect x="232" y="26" width="104" height="138" rx="12" fill="none" stroke="#fff" stroke-width="4"/>`,
 ()=>wall(W,H)+bulbs(W,40)+man('B',{x:72,y:270,s:.96,mood:'down',open:'#8e2f4c'})+man('S',{x:292,y:286,s:.96,mood:'laugh',tilt:8})+man('V',{x:182,y:290,s:1.18,mood:'smile',shirt:GREEN}),
 ()=>wall(W,H,'nite','#0a0d33')+`<path d="M60 640L140 470H260L330 640Z" fill="#7f8cff" opacity=".18"/>`+man('S',{x:180,y:270,s:1.35,mood:'worry',l:[[-70,180],[-30,208]],r:[[70,180],[30,208]]})+`<path d="M70 560H290L320 640H40Z" fill="#05050f"/><path d="M84 470H276V566H84Z" fill="#15172e"/><circle cx="180" cy="518" r="9" fill="#4a52d8"/>`,
 ()=>`<rect width="360" height="640" fill="#050508"/>`+[...Array(12)].map((_,i)=>{const h=[150,190,170,230,260,240,300,330,300,360,400,380][i];return`<rect x="${i*30}" y="${640-h}" width="30" height="${h}" fill="url(#rib)"/><rect x="${i*30+20}" y="${640-h}" width="10" height="${h}" fill="#000" opacity=".28"/>`}).join('')+`<defs><linearGradient id="rib" x1="0" y1="1" x2="0" y2="0"><stop stop-color="#ff9a94"/><stop offset=".2" stop-color="#e0408f"/><stop offset=".45" stop-color="#7650e0"/><stop offset=".7" stop-color="#1d4fd8"/><stop offset="1" stop-color="#0b1a6e" stop-opacity="0"/></linearGradient></defs><text x="26" y="110" font-family="Geist,Arial" font-weight="300" font-size="58" letter-spacing="-2.600" fill="#fff">Launde</text><text x="26" y="168" font-family="Geist,Arial" font-weight="300" font-size="58" letter-spacing="-2.600" fill="#fff">Lapaade</text>`
];

Object.assign(CAST,{F:{w:58,h:54,aw:25,rx:35,ry:40,skin:'#b9794c',dk:'#8f5630',hair:'#1a1218',shirt:'#6f8f7a'},M:{w:54,h:54,aw:23,rx:34,ry:39,skin:'#c08a5f',dk:'#986640',hair:'#3a3038',shirt:'#9c5570'},N:{w:54,h:46,aw:24,rx:33,ry:40,skin:'#c68c5c',dk:'#9d683c',hair:'#1d131a',shirt:'#9db4de'},
 K:{w:66,h:58,aw:28,rx:35,ry:42,skin:'#b87a4f',dk:'#8f5832',hair:'#1a1218',shirt:'#e9e4dc'},
 A:{w:68,h:60,aw:29,rx:35,ry:42,skin:'#a96c44',dk:'#80492a',hair:'#1a1218',shirt:'#5f7f9e'},
 D:{w:60,h:50,aw:27,rx:34,ry:41,skin:'#cf9566',dk:'#a66f45',hair:'#1a1218',shirt:'#e9d2a4'}});
CAST.P.shirt='#d9d2c6';

const LG=`<defs><linearGradient id="room" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5a5468"/><stop offset="1" stop-color="#26222f"/></linearGradient><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#5b4a86"/><stop offset=".7" stop-color="#e58a78"/><stop offset="1" stop-color="#ffd2a0"/></linearGradient><linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff4dc" stop-opacity=".5"/><stop offset="1" stop-color="#fff4dc" stop-opacity="0"/></linearGradient><linearGradient id="morn" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8f7fd0"/><stop offset="1" stop-color="#5b4a9c"/></linearGradient></defs>`;
const BL='#3f74ff';
const hang=(x,y,f)=>`<path d="M${x} ${y}q0 -16 12 -14" stroke="#c9c3d8" stroke-width="4" fill="none"/><path d="M${x-16} ${y+6}L${x-46} ${y+22}L${x-60} ${y+66}L${x-40} ${y+74}V${y+190}H${x+40}V${y+74}L${x+60} ${y+66}L${x+46} ${y+22}L${x+16} ${y+6}L${x} ${y+22}Z" fill="${f}"/><path d="M${x} ${y+22}V${y+190}" stroke="#000" opacity=".18" stroke-width="3"/>`;
const machine=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-150 0H150V22H-150Z" fill="#6b5340"/><path d="M-120 0V-26H120V0Z" fill="#15131b"/><path d="M62 -26V-104H-70Q-104 -104 -104 -70V-44H-78V-62Q-78 -70 -68 -70H24V-26Z" fill="#1d1a25"/><path d="M-91 -44V-22" stroke="#c9c3d8" stroke-width="5"/><circle cx="84" cy="-84" r="30" fill="#2c2836" stroke="#8d86a3" stroke-width="7"/><circle cx="84" cy="-84" r="6" fill="#8d86a3"/><path d="M-50 -88H30" stroke="#c9a45c" stroke-width="5"/><path d="M6 -104v-20" stroke="#c9c3d8" stroke-width="5"/><rect x="-5" y="-136" width="22" height="26" rx="4" fill="#d9d2c6"/></g>`;
const shop=`<rect width="800" height="1000" fill="url(#room)"/><path d="M0 96H800" stroke="#8d86a3" stroke-width="7"/>${[70,186,640,752].map((x,i)=>hang(x,110,['#8a93ad','#cfc6b8','#7c6f8c','#b3a797'][i])).join('')}<rect x="250" y="40" width="300" height="16" rx="8" fill="#fff"/><path d="M250 56H550L800 1000H0Z" fill="url(#beam)"/><rect x="0" y="330" width="170" height="14" fill="#6b5340"/>${[0,1,2,3,4].map(i=>`<rect x="${8+i*31}" y="${254+(i%2)*10}" width="26" height="${76-(i%2)*10}" rx="5" fill="${['#9c5570','#5f7f9e','#d9d2c6','#6f8f7a','#b98a4e'][i]}"/>`).join('')}`;
const tape=(d)=>`<path d="${d}" stroke="#f2c84b" stroke-width="15" fill="none"/><path d="${d}" stroke="#5a4310" stroke-width="15" fill="none" stroke-dasharray="2 12" opacity=".7"/>`;
/* each scene: [picture, the blue thread on top] */
const SC={
 button:[()=>LG+shop+man('N',{x:505,y:330,s:2,mood:'down',tilt:-7,shirt:'#f4f1ec',l:[[-58,170],[-52,244]],r:[[58,170],[52,244]]})+man('P',{x:262,y:420,s:1.95,mood:'down',tilt:14,shirt:'#8b93a8',l:[[-70,170],[-20,226]],r:[[98,150],[104,92]]})+`<g transform="translate(262 420) scale(1.95)">${tape('M-30 58Q-42 130 -34 190M26 58Q40 130 34 176')}</g>`+machine(640,960,1),
  ()=>`<path d="M465 599Q430 520 480 560T507 606" stroke="${BL}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M500 599l14 14M514 599l-14 14" stroke="${BL}" stroke-width="6" stroke-linecap="round"/>`],
 auto:[()=>LG+`<rect width="800" height="1000" fill="url(#dusk)"/>${[0,1,2,3,4,5,6].map(i=>`<rect x="${i*120-20}" y="${150+(i*67)%130}" width="104" height="500" fill="#4a3a6c"/>`).join('')}<path d="M0 0H800V120Q400 60 0 120Z" fill="#1d1a25"/><path d="M0 0H60V1000H0ZM740 0H800V1000H740Z" fill="#1d1a25"/><rect y="560" width="800" height="440" fill="#3a3346"/><path d="M50 600Q400 560 750 600V1000H50Z" fill="#574d68"/>`+man('T',{x:255,y:400,s:1.72,mood:'side',shirt:'#d9d2c6',l:[[-58,170],[-22,222]],r:[[58,168],[40,214]],hold:'<rect x="-26" y="-22" width="62" height="40" rx="3" fill="#fff"/><path d="M-14 -10h38M-14 0h38M5 -22v40" stroke="#a9a3b5" stroke-width="3"/>'})+man('N',{x:555,y:370,s:1.78,mood:'flat',tilt:4,shirt:'#f4f1ec',l:[[-62,170],[-20,226]],r:[[62,170],[22,226]]})+`<path d="M560 120L800 60V1000H460Z" fill="#fff4dc" opacity=".2"/><path d="M60 870Q400 800 740 870V1000H60Z" fill="#1d1a25"/><path d="M270 1000Q280 850 400 845Q520 850 530 1000Z" fill="#8a7a50"/><ellipse cx="400" cy="800" rx="62" ry="70" fill="#1a1620"/>`,
  ()=>`<path d="M555 608l15 15M570 608l-15 15" stroke="${BL}" stroke-width="6" stroke-linecap="round"/>`],
 seam:[()=>LG+shop+man('N',{x:580,y:300,s:1.7,mood:'worry',tilt:-5,shirt:'#5f6f92',l:[[-62,170],[-34,216]],r:[[62,170],[30,216]]})+man('P',{x:300,y:410,s:2.15,mood:'down',tilt:6,shirt:'#8b93a8',l:[[-84,176],[-30,216]],r:[[84,170],[44,206]]})+`<path d="M110 870Q140 770 300 790T560 840L640 1000H70Z" fill="#f4f1ec"/><path d="M300 790Q330 880 300 1000M470 812Q500 900 520 1000" stroke="#cfc8bb" stroke-width="6" fill="none"/><circle cx="394" cy="856" r="21" fill="#925a33"/><path d="M380 848l30 -12l8 20l-30 12z" fill="#fff"/>`,
  ()=>`<path d="M130 866Q200 812 372 850" stroke="${BL}" stroke-width="6" fill="none" stroke-dasharray="15 11" stroke-linecap="round"/>`],
 tape:[()=>LG+`<rect width="800" height="1000" fill="url(#morn)"/><rect x="60" y="90" width="250" height="300" rx="8" fill="url(#dusk)"/><path d="M185 90v300M60 240h250" stroke="#3b2f74" stroke-width="12"/><path d="M60 90H310L760 1000H240Z" fill="#ffd2a0" opacity=".2"/><path d="M0 830H800V1000H0Z" fill="#33286a"/><path d="M560 760H800V850H560Z" fill="#8f7fd0"/>`+machine(700,850,.75)+man('N',{x:490,y:310,s:2,mood:'down',tilt:-10,shirt:'#f4f1ec',l:[[-76,160],[-82,236]],r:[[76,160],[74,238]]})+man('P',{x:262,y:390,s:1.95,mood:'down',tilt:16,shirt:'#2f9a82',l:[[-30,196],[84,142]],r:[[122,118],[186,136]]})+tape('M428 664Q520 700 620 656'),
  ()=>'']
};
/* ten objects, one per episode */
const wht='#f4f1ec',gr='#8d86a3',dk='#2c2836',ob=(b)=>`<svg viewBox="0 0 160 120" aria-hidden="true">${b}</svg>`,bt=`stroke="${BL}" stroke-width="5" stroke-linecap="round" fill="none"`;
const OBJ=[
 ob(`<circle cx="80" cy="60" r="44" fill="${wht}"/><circle cx="80" cy="60" r="34" fill="none" stroke="#cfc8bb" stroke-width="4"/>${[[68,48],[92,48],[68,72],[92,72]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="${dk}"/>`).join('')}<path d="M68 48L92 72M92 48L68 72" ${bt}/>`),
 ob(`<path d="M34 14H112L126 28V108H34Z" fill="${wht}"/><path d="M48 36h58M48 50h64M48 64h40" stroke="${gr}" stroke-width="5"/><path d="M48 92q10 -14 18 -2t20 -6" ${bt}/>`),
 ob(`<rect x="36" y="22" width="88" height="80" rx="8" fill="${dk}" stroke="${gr}" stroke-width="5"/><rect x="48" y="36" width="64" height="30" rx="3" fill="#0a0a0a"/><path d="M70 43v16M90 43v16" ${bt}/><path d="M50 82h60" stroke="${gr}" stroke-width="5"/>`),
 ob(`<path d="M30 60H130V100H30Z" fill="${wht}"/><path d="M30 60q12 16 25 0q12 16 25 0q12 16 25 0q12 16 25 0V44H30Z" fill="${gr}"/><path d="M24 100H136" stroke="${gr}" stroke-width="6"/><path d="M80 44V22" ${bt}/>`),
 ob(`<path d="M66 112V40Q66 18 80 18T94 40V112Z" fill="#a9917c"/><path d="M62 44H98V78H62Z" fill="${wht}"/><path d="M62 56L98 50M62 70L98 64" stroke="#cfc8bb" stroke-width="4"/><path d="M104 20L128 96" stroke="${gr}" stroke-width="5" stroke-linecap="round"/><path d="M106 26Q140 20 132 56T148 96" ${bt}/>`),
 ob(`<g transform="translate(74 100) scale(.56)">${'MACHINE'}</g><path d="M32 74Q10 96 30 108" ${bt}/>`.replace('MACHINE',machine(0,0,1))),
 ob(`<path d="M20 30Q80 10 140 34V104Q80 84 20 104Z" fill="${wht}"/><path d="M26 66Q80 46 134 68" ${bt} stroke-dasharray="11 9"/>`),
 ob(`<path d="M52 22H108L100 104H60Z" fill="#b8b2c6" opacity=".6"/><path d="M55 48H105L100 104H60Z" fill="#a9795a"/><path d="M44 110H116" stroke="${gr}" stroke-width="6" stroke-linecap="round"/><path d="M70 36q-8 -12 2 -22" ${bt}/>`),
 ob(`<path d="M22 24H138V82H66L44 104V82H22Z" fill="${dk}" stroke="${gr}" stroke-width="4"/>${[56,80,104].map(x=>`<circle cx="${x}" cy="53" r="7" fill="${BL}"/>`).join('')}`),
 ob(`<circle cx="70" cy="62" r="40" fill="#f2c84b"/><circle cx="70" cy="62" r="24" fill="#c99d2c"/><circle cx="70" cy="62" r="9" fill="${dk}"/><path d="M70 102H142" stroke="#f2c84b" stroke-width="18"/><path d="M84 96v8M98 96v12M112 96v8M126 96v12" stroke="#5a4310" stroke-width="3"/>`)];
