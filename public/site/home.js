import {clamp,lerp,ease,still,small,seen,each,pane,source,drawBars,MOODS,mixPalette} from './light.js?v=4'
import {$,$$} from './common.js?v=4'
import {startWall} from './wall.js?v=4'
startWall($('#wall'),$('#glass'))

const S=$$('#services button'),big=pane($('#pane'),source(S[0].dataset.src),{slat:26});big.open=1
S.forEach(b=>{const go=()=>{if(b.getAttribute('aria-pressed')==='true')return;S.forEach(o=>o.setAttribute('aria-pressed',o===b));big.swap(source(b.dataset.src))};let w;b.onclick=go;b.onpointerenter=e=>{if(e.pointerType==='mouse')w=setTimeout(go,140)};b.onpointerleave=()=>clearTimeout(w);b.onfocus=go})

// A day on set: the sun crosses the bars as you scroll
const AT=[8,10,17],day=$('#day'),sun=$('#sun'),li=$$('#steps li'),near=seen(day);let dp=-1,dw=0
each(()=>{if(!near())return;const r=day.getBoundingClientRect(),p=clamp(-r.top/(r.height-innerHeight));if(Math.abs(p-dp)<.0004&&dw===sun.clientWidth)return;dp=p;dw=sun.clientWidth
  const h=lerp(7.5,19.6,p),n=small()?18:48,at=lerp(-.06,1.06,p),up=Math.sin(Math.PI*clamp((h-6)/14)),bars=Array.from({length:n},(_,i)=>{const d=(i+.5)/n-at;return .1+.05*Math.sin(i*1.9)*Math.cos(i*.7)+(.2+.5*up)*Math.exp(-(d*d)/.045)+.05*up})
  const m=h<9.5?mixPalette(MOODS.dawn,MOODS.day,clamp((h-7.5)/2)):h<16?MOODS.day:h<19?mixPalette(MOODS.day,MOODS.dusk,(h-16)/3):mixPalette(MOODS.dusk,MOODS.night,clamp((h-19)/3));drawBars(sun,bars,m)
  let k=0;AT.forEach((x,i)=>{if(h>=x-.4)k=i});li.forEach((e,i)=>e.classList.toggle('on',i===k));$('#made').textContent=Math.max(1,Math.round(33*ease(clamp((h-9.6)/7.2))));const H=Math.floor(h)%24;$('#clock').textContent=`${H%12||12}:${String(Math.floor(h%1*4)*15).padStart(2,'0')} ${H<12?'am':'pm'}`})

// Price: one bar of light for every ad
const vol=$('#vol'),lights=$('#lights'),pn=seen($('#price'));let lit=0,dirty=true
vol.oninput=()=>{const n=+vol.value;$('#n').textContent=n;$('#rs').textContent='₹'+(n*15000).toLocaleString('en-IN');const a=$('#plan');a.textContent=`Get a plan for ${n} ads`;a.href=`/creative-volume?ads=${n}`;dirty=true};vol.oninput();addEventListener('resize',()=>dirty=true)
each(()=>{if(!pn()||!dirty)return;const n=+vol.value,w=small()?100:200;lit=still?n:lerp(lit,n,.14);if(Math.abs(lit-n)<.05){lit=n;dirty=false}drawBars(lights,Array.from({length:w},(_,i)=>{const a=(i+1)*200/w,on=clamp(lit-a+1);return Math.max(.16,.42+.3*Math.sin(i*.31)*Math.cos(i*.13)+.18*Math.sin(i*1.7))*on+.05}),MOODS.day,{off:lit*w/200,dim:'#e7e7ea'})})
