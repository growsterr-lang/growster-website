import {pane,source} from './light.js?v=5'
import {$,$$} from './common.js?v=5'
const B=$$('.names button'),p=pane($('.names canvas'),source(B[0].dataset.src),{slat:26});p.open=1
const pick=b=>{if(b.getAttribute('aria-pressed')==='true')return;B.forEach(o=>o.setAttribute('aria-pressed',o===b));p.swap(source(b.dataset.src))}
B.forEach(b=>{let w;b.onclick=()=>pick(b);b.onfocus=()=>{if(b.matches(':focus-visible'))pick(b)};b.onpointerenter=e=>{if(e.pointerType==='mouse')w=setTimeout(()=>pick(b),150)};b.onpointerleave=()=>clearTimeout(w)})
// On a phone the list itself is the control: whichever name reaches the middle opens
if(matchMedia('(max-width:820px)').matches){let q;addEventListener('scroll',()=>{clearTimeout(q);q=setTimeout(()=>{const y=innerHeight*.66,r=$('.names ul').getBoundingClientRect();if(r.top>y||r.bottom<y)return;pick(B.reduce((a,b)=>Math.abs(b.getBoundingClientRect().top+20-y)<Math.abs(a.getBoundingClientRect().top+20-y)?b:a))},90)},{passive:true})}
