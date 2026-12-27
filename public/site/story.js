import {clamp,lerp,ease,still,small,seen,each,pane,source,drawBars,MOODS,mixPalette} from './light.js?v=5'
import {$,$$} from './common.js?v=5'
// One bar of light in 2019. More every year.
const sec=$('#tale'),c=$('canvas',sec),li=$$('#tale li'),yr=$('.yr'),on=seen(sec),N=li.length,GROW=[.0,.02,.1,.2,.34,.52,.8,1];let q=0;const hash=n=>{const v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v)},noise=x=>{const i=Math.floor(x);return lerp(hash(i),hash(i+1),ease(x-i))}
const mood=[MOODS.day,MOODS.day,MOODS.dawn,MOODS.dawn,MOODS.day,MOODS.day,MOODS.day,MOODS.dusk]
each(t=>{if(!on())return;const r=sec.getBoundingClientRect(),P=clamp(-r.top/(r.height-innerHeight));q=still?P:lerp(q,P,.14);const at=q*(N-.001),k=Math.min(N-1,Math.floor(at)),f=at-k
  li.forEach((e,i)=>{const d=at-i,o=i===0?1-ease(clamp((d-.72)/.2)):i===N-1?ease(clamp((d-.06)/.2)):ease(clamp((d-.06)/.18))*(1-ease(clamp((d-.8)/.16)));e.style.opacity=o;e.style.visibility=o<.01?'hidden':'visible';e.style.transform=`translateY(${(i===0&&d<.5?0:(d<.5?1-o:o-1)*34).toFixed(1)}px)`})
  const y=li[k].dataset.y;if(yr.textContent!==y){yr.textContent=y}yr.style.opacity=k===0?ease(clamp((f-.1)/.3))*.92*(1-0):.92
  const s=ease(f),grow=lerp(GROW[k],GROW[Math.min(N-1,k+1)],s),n=small()?30:80,mid=small()?.5:.62,pal=mixPalette(mood[k],mood[Math.min(N-1,k+1)],s)
  const hs=[],gl=[];for(let i=0;i<n;i++){const x=(i+.5)/n,d=Math.abs(x-mid),reach=.5/n+grow*1.05,a=clamp((reach-d)*n*.5+.5);const wave=.3+.5*noise(i*.21)+.28*noise(i*.9+40),b=.05*Math.sin(t/1500+i*.7);hs.push(a*(d<.5/n?lerp(.3,.62,grow):(.08+grow*.5)*wave+b*(.3+grow)));gl.push(a)}
  drawBars(c,hs,pal,{glow:gl})})
const m=$('#man canvas'),p=pane(m,source('t_harshit.jpg'),{slat:26,top:0}),io=new IntersectionObserver(e=>{if(e[0].isIntersecting){p.open=1;io.disconnect()}},{threshold:.55});io.observe(m)
