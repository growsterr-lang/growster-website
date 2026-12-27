// Shared light and glass. Plain modules, no build step.
export const A='/site/a/'
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t)
export const still=matchMedia('(prefers-reduced-motion: reduce)').matches
export const small=()=>innerWidth<760
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))
// From the warm foot of a bar to its fading top
export const MOODS=Object.fromEntries(Object.entries({day:['#ff9a94','#e0408f','#7650e0','#1d4fd8','#0b1a6e'],dawn:['#ffd2a0','#ff9478','#e0609a','#8a4fb8','#3b2a6e'],dusk:['#d65c98','#a83f9e','#6a3cc4','#3435a8','#141a5c'],night:['#7f8cff','#4a52d8','#2f35a8','#1d2272','#0d1140']}).map(([k,v])=>[k,v.map(hex)]))
export const mixPalette=(a,b,t)=>a.map((c,i)=>c.map((v,j)=>lerp(v,b[i][j],t)))
export const css=(c,o=1)=>`rgba(${c.map(Math.round).join(',')},${o})`
export const fit=(el,max=2)=>{const d=Math.min(max,devicePixelRatio||1),w=Math.round(el.clientWidth*d),h=Math.round(el.clientHeight*d);if(el.width!==w||el.height!==h){el.width=w;el.height=h}return d}
export const seen=(el,m='15% 0px')=>{let on=false;new IntersectionObserver(e=>on=e[e.length-1].isIntersecting,{rootMargin:m}).observe(el);return()=>on}

// One frame loop for the whole page
const jobs=new Set();export const each=f=>{jobs.add(f);if(still)f(0)}
const run=t=>{jobs.forEach(f=>f(t));requestAnimationFrame(run)};if(!still)requestAnimationFrame(run);else{const all=()=>jobs.forEach(f=>f(0));addEventListener('scroll',all,{passive:true});setInterval(all,250)}

// Silent loops that download when first needed and only play while someone can see them
const clips={},photos={}
const HD=new Set('amodira bella cahoot gomechanic libas lucira rubans sawsee sky snitch snitch-check snitch-gold snitch-store snitch-studio sober virgio virgio-red zouk'.split(' '))
export const clip=n=>clips[n]??=(()=>{const v=Object.assign(document.createElement('video'),{muted:true,loop:true,playsInline:true,preload:'none'});v.setAttribute('muted','');v.users=new Set();v.file=A+n+'.mp4';v.name=n;return v})()
const tend=()=>{Object.values(clips).forEach(v=>{const want=[...v.users].some(f=>f())&&!document.hidden;if(want&&!v.src){v.src=v.file;v.load()}if(want&&!still&&v.paused)v.play().catch(()=>{});if(!want&&!v.paused)v.pause()});Object.values(photos).forEach(p=>{if(!p.src&&[...p.users].some(f=>f()))p.src=p.file})}
setInterval(tend,300);addEventListener('pointerdown',()=>setTimeout(tend,0))

/** A few stills that drift and cross-fade, used like a video. */
export function reel(names){const c=document.createElement('canvas');c.width=1900;c.height=1000;const g=c.getContext('2d');let pics=null;c.users=new Set();const load=()=>pics??=names.map(n=>Object.assign(new Image(),{src:A+n+'.webp'}))
  each(t=>{if(![...c.users].some(f=>f()))return;load();const L=4200,p=t/L,k=Math.floor(p)%pics.length,f=p%1;const put=(im,z,o)=>{if(!im.complete||!im.naturalWidth)return;const s=Math.max(c.width/im.naturalWidth,c.height/im.naturalHeight)*(1.03+z*.07),w=im.naturalWidth*s,h=im.naturalHeight*s;g.globalAlpha=o;g.drawImage(im,(c.width-w)/2,(c.height-h)*.3,w,h);c.ready=true};put(pics[k],f,1);if(f>.8)put(pics[(k+1)%pics.length],0,(f-.8)/.2)});return c}
export const photo=n=>photos[n]??=Object.assign(new Image(),{file:A+n,users:new Set()})
/** libas → a loop, devil1+devil2 → a reel, face.jpg → a photo */
const srcs={};export const source=n=>srcs[n]??=n.includes('+')?reel(n.split('+')):/\.\w+$/.test(n)?photo(n):clip(n)

const strip=document.createElement('canvas');strip.width=1;strip.height=512;const sg=strip.getContext('2d')
/** Touching bars of light. Heights are 0 to 1 of the canvas. */
export function drawBars(el,hs,pal,{off=hs.length,dim,glow,flat}={}){
  fit(el);const g=el.getContext('2d'),W=el.width,H=el.height,w=W/hs.length;g.clearRect(0,0,W,H)
  const lg=sg.createLinearGradient(0,0,0,512);lg.addColorStop(0,css(pal[4],0));lg.addColorStop(.2,css(pal[4]));lg.addColorStop(.42,css(pal[3]));lg.addColorStop(.62,css(pal[2]));lg.addColorStop(.82,css(pal[1]));lg.addColorStop(1,css(pal[0]));sg.clearRect(0,0,1,512);sg.fillStyle=lg;sg.fillRect(0,0,1,512)
  hs.forEach((h,i)=>{const x=Math.floor(i*w),x2=Math.floor((i+1)*w)+(dim?-Math.max(1,w*.25):0),y=H*(1-clamp(h));if(i>=off&&dim){g.fillStyle=dim;g.fillRect(x,H*.95,x2-x,H*.05);return}g.globalAlpha=glow?clamp(glow[i]):1;g.drawImage(strip,0,0,1,512,x,y,x2-x,H-y);g.globalAlpha=1;if(!dim&&!flat){const e=g.createLinearGradient(x,0,x2,0);e.addColorStop(.35,'rgba(5,5,8,0)');e.addColorStop(1,'rgba(5,5,8,.34)');g.fillStyle=e;g.fillRect(x,y,x2-x,H-y)}})
}

/** One pane of ribbed glass over moving pictures. open 0 is ribbed, 1 is clear. */
export function pane(el,src,{slat=24,top=.1,speed=1,margin}={}){
  const g=el.getContext('2d'),on=seen(el,margin),open=()=>on()&&P.open>.5,P={open:0,swap(s){if(s===src&&!next)return;next=s;s.users?.add(on);sharp(s);fade=0}};let o=null,next=null,fade=1,last='',hd=null;const sharp=s=>{hd?.users.delete(open);hd=s.name&&HD.has(s.name)?clip(s.name+'-hd'):null;hd?.users.add(open)};src.users?.add(on);sharp(src)
  const ready=s=>s.getContext?s.ready:s.readyState!==undefined?s.readyState>1:s.complete&&s.naturalWidth
  each(()=>{
    if(!on())return;if(o===null)o=P.open;let want=P.open;if(next){fade+=still?1:.06;if(fade<.5||!ready(next)&&fade<4)want=0;else{src.users?.delete(on);src=next;next=null;last=''}}o=still?want:lerp(o,want,(next||o<want?.1:.08)*speed);if(Math.abs(o-want)<.002)o=want
    if(!ready(src))return;let pic=src;if(hd&&!next&&P.open>.5&&hd.readyState>2){if(!hd.met){hd.met=true;hd.currentTime=src.currentTime%(hd.duration||1)}else if(!hd.seeking)pic=hd}const d=fit(el,2),W=el.width,H=el.height;if(!W)return;const key=`${W},${H},${o.toFixed(3)}`,moves=src.getContext||src.videoWidth;if(!moves&&key===last)return;last=key
    const vw=pic.videoWidth||pic.naturalWidth||pic.width,vh=pic.videoHeight||pic.naturalHeight||pic.height,n=Math.max(1,Math.round(W/(slat*d))),w=W/n,k=Math.max(W/vw,H/vh),cw=W/k,ch=H/k,x0=(vw-cw)/2,y0=(vh-ch)*top
    if(o===1){g.imageSmoothingQuality='high';g.drawImage(pic,x0,y0,cw,ch,0,0,W,H);return}
    for(let i=0;i<n;i++){const local=clamp(o*1.5-Math.abs(i/n-.5)*.9*(1-o)),G=1-ease(local),sw=cw/n*lerp(1,Math.max(4,vw/cw*3),G),cx=x0+cw*(i+.5)/n,sx=clamp(cx-sw/2,0,Math.max(0,vw-Math.min(sw,vw))),x=Math.floor(i*w),x2=Math.floor((i+1)*w)
      g.drawImage(pic,sx,y0,Math.min(sw,vw),ch,x,0,x2-x,H)
      if(G>.004){g.globalAlpha=G*.62;const l=g.createLinearGradient(0,H*.05,0,H);MOODS.day.slice().reverse().forEach((c,j)=>l.addColorStop(j/4,css(c)));g.globalCompositeOperation='multiply';g.fillStyle=l;g.fillRect(x,0,x2-x,H);g.globalCompositeOperation='screen';g.globalAlpha=G*.42;g.fillRect(x,0,x2-x,H);g.globalCompositeOperation='source-over';g.globalAlpha=G;const e=g.createLinearGradient(x,0,x2,0);e.addColorStop(0,'rgba(255,255,255,.16)');e.addColorStop(.16,'rgba(255,255,255,0)');e.addColorStop(.45,'rgba(5,5,8,0)');e.addColorStop(1,'rgba(5,5,8,.5)');g.fillStyle=e;g.fillRect(x,0,x2-x,H);g.globalAlpha=1}}
  });return P
}

/** A row of glass you wipe. It walks one step at a time and never skips anyone. */
export function row(box,{slat,pace=420,start=0}){
  const items=[...box.children],panes=items.map(b=>pane(b.querySelector('canvas'),source(b.dataset.src),{slat}));let cur=-1,goal=start,due=0
  const show=k=>{if(k===cur)return;cur=k;items.forEach((b,i)=>{b.setAttribute('aria-expanded',i===k);panes[i].open=i===k?1:0})};show(start)
  const wide=()=>!matchMedia('(max-width:760px)').matches
  box.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!wide())return;const r=box.getBoundingClientRect(),k=Math.floor(clamp((e.clientX-r.left)/r.width,0,.9999)*items.length);if(k!==goal){if(goal===cur)due=performance.now()+110;goal=k}})
  box.addEventListener('pointerleave',()=>goal=cur)
  each(t=>{if(cur!==goal&&wide()&&t>=due){show(cur+Math.sign(goal-cur));due=t+pace}})
  items.forEach((b,i)=>{b.addEventListener('focus',()=>{if(b.matches(':focus-visible')){goal=i;show(i)}});b.addEventListener('click',()=>{goal=i;show(i);if(!wide())b.scrollIntoView({behavior:still?'auto':'smooth',inline:'center',block:'nearest'})})})
  box.addEventListener('scroll',()=>{if(wide())return;const m=box.scrollLeft+box.clientWidth/2;let k=0,d=1e9;items.forEach((b,i)=>{const q=Math.abs(b.offsetLeft+b.offsetWidth/2-m);if(q<d){d=q;k=i}});goal=k;show(k)},{passive:true})
}
