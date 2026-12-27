import {steps,closing,clamp,lerp,still,small,seen,each,drawBars,MOODS,mixPalette,$,$$} from './steps.js?v=4'
import {pane,source} from './light.js?v=4'
const sec=$('#project'),c=$('canvas',sec),on=seen(sec);let lift=0
$$('.picks label').forEach(l=>{const k=$('canvas',l),i=$('input',l),p=pane(k,source(k.dataset.src),{slat:22});const set=o=>p.open=i.checked?1:o?.62:0;l.onpointerenter=e=>{if(e.pointerType==='mouse')set(true)};l.onpointerleave=()=>set(false);i.onchange=()=>set(false);set(false)})
const f=steps(sec,{describe:d=>`Service: ${d.getAll('service').join(', ')} | Budget: ${d.get('spend')||'not said'}`})
each(t=>{if(!on())return;const want=f.done?1:.12+f.step*.27;lift=still?want:lerp(lift,want,.05);const n=small()?18:52,age=f.done?t-f.done:0;drawBars(c,Array.from({length:n},(_,i)=>{const x=i/n;return lift*(.16+.44*x*x+.06*Math.sin(i*1.3+t/1600))+(f.done?.18*Math.max(0,Math.sin(age/240-i*.3))*Math.exp(-age/2400):0)}),mixPalette(MOODS.dusk,MOODS.day,clamp(f.step/2)))})
closing()
