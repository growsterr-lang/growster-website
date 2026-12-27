import {clamp,lerp,still,small,seen,each,drawBars,MOODS,mixPalette} from './light.js?v=5'
import {$,$$} from './common.js?v=5'
const said=$('#said');let hide=0;const tell=t=>{said.textContent=t;said.classList.add('on');clearTimeout(hide);hide=setTimeout(()=>said.classList.remove('on'),2200)}
const copy=async(t,ok)=>{try{await navigator.clipboard.writeText(t)}catch{const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();document.execCommand('copy');a.remove()}tell(ok)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-copy]');if(b)copy(b.dataset.copy,`Copied ${b.dataset.copy}`)})
$('#brief').onclick=async()=>{try{const r=await fetch('/brandbook.md');if(!r.ok)throw 0;await copy(await r.text(),'Copied. Paste it into your AI tool.')}catch{tell('That didn’t copy. Try the plain text link at the bottom.')}}

// Opening and closing light: it lifts where you point
const sky=(el,base)=>{const on=seen(el),sec=el.parentElement;let px=null;const hs=[];sec.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();px=(e.clientX-r.left)/r.width});sec.addEventListener('pointerleave',()=>px=null)
  each(t=>{if(!on())return;const n=small()?14:40;for(let i=0;i<n;i++){const x=(i+.5)/n,w=base(x)*(small()?.7:1)+(still?0:.03*Math.sin(t/1500+i*.6))+(px===null?0:.2*Math.exp(-((x-px)**2)*120));hs[i]=still?w:lerp(hs[i]??0,w,.05)}hs.length=n;drawBars(el,hs,MOODS.day)})}
sky($('#book canvas'),x=>.1+.76*x**2.2);sky($('#last canvas'),x=>.1+.5*x*x)

// The light maker
const c=$('#maker'),on=seen(c),ribs=$('#ribs');let mood='day',pal=MOODS.day.map(v=>[...v]),seed=7,now=[],mx=null
const rnd=(i,s)=>{const v=Math.sin(i*12.9898+s*78.233)*43758.5453;return v-Math.floor(v)},noise=(x,s)=>{const i=Math.floor(x),f=x-i,k=f*f*(3-2*f);return lerp(rnd(i,s),rnd(i+1,s),k)}
const want=(i,n)=>.14+.78*(.62*noise(i/n*6,seed)+.38*noise(i/n*22,seed+9))
c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();mx=[(e.clientX-r.left)/r.width,1-(e.clientY-r.top)/r.height]});c.addEventListener('pointerleave',()=>mx=null)
each(()=>{if(!on())return;const n=Math.round(+ribs.value*(small()?.5:1));pal=still?MOODS[mood]:mixPalette(pal,MOODS[mood],.07);const a=[];for(let i=0;i<n;i++){let h=want(i,n);if(mx){const k=Math.exp(-(((i+.5)/n-mx[0])**2)*90);h=lerp(h,mx[1],k)}a.push(still?h:lerp(now[Math.min(now.length-1,Math.floor(i/n*now.length))]??0,h,.08))}now=a;drawBars(c,a,pal)})
$$('[data-mood]').forEach(b=>b.onclick=()=>{mood=b.dataset.mood;$$('[data-mood]').forEach(o=>o.setAttribute('aria-pressed',o===b))})
$('#mix').onclick=()=>seed=Math.random()*1e3|0
$('#take').onclick=()=>{const W=3840,H=2160,o=document.createElement('canvas');o.width=W;o.height=H;const g=o.getContext('2d');g.fillStyle='#050508';g.fillRect(0,0,W,H);const n=now.length,p=MOODS[mood];now.forEach((h,i)=>{const x=Math.floor(i*W/n),x2=Math.floor((i+1)*W/n),y=H*(1-clamp(h)*.94),l=g.createLinearGradient(0,y,0,H);[[0,p[4],0],[.2,p[4],1],[.42,p[3],1],[.62,p[2],1],[.82,p[1],1],[1,p[0],1]].forEach(([s,v,a])=>l.addColorStop(s,`rgba(${v.join()},${a})`));g.fillStyle=l;g.fillRect(x,y,x2-x,H-y);const e=g.createLinearGradient(x,0,x2,0);e.addColorStop(.35,'rgba(5,5,8,0)');e.addColorStop(1,'rgba(5,5,8,.34)');g.fillStyle=e;g.fillRect(x,y,x2-x,H-y)})
  o.toBlob(b=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`Growster light ${mood}.png`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000);tell('Saved, 3840 by 2160')},'image/png')}

// Motion lanes
const play=b=>{const i=$('i',b),d=b.clientWidth-28;if(still){i.style.transform=`translateX(${d}px)`;return}i.animate([{transform:'none'},{transform:`translateX(${d}px)`}],{duration:+b.dataset.ms,easing:'cubic-bezier(.2,.8,.2,1)',fill:'forwards'})}
const lanes=$$('.lanes button');lanes.forEach(b=>b.onclick=()=>play(b));new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){lanes.forEach((b,i)=>setTimeout(play,300+i*250,b));o.disconnect()}},{threshold:.4}).observe($('.lanes'))

// He runs when you ask
const ham=$('#hambig');ham.onclick=()=>{if(still||ham.classList.contains('off'))return;ham.classList.add('off');const r=document.createElement('div');r.className='runner';r.append($('svg',ham).cloneNode(true));document.body.append(r);r.animate([{transform:'translateX(-160px)'},{transform:`translateX(${innerWidth+20}px)`}],{duration:3600}).onfinish=()=>{r.remove();ham.classList.remove('off')}}
