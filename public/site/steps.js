// The question-by-question form on the lead pages.
import {clamp,lerp,still,small,seen,each,drawBars,MOODS,mixPalette} from './light.js?v=5'
import {$,$$,saveLead,phoneOk} from './common.js?v=5'
/** level(step) sets how bright the light is, describe(data) writes the note for the team. */
export function steps(sec,{describe,onStep}){
  const form=$('form',sec),S=$$('.step',form);let k=0,busy=false,done=0
  const go=(n,focus=true)=>{S.forEach((s,i)=>{s.classList.toggle('on',i===n);s.classList.toggle('past',i<n);s.inert=i!==n});k=n;onStep?.(n);if(focus){sec.scrollIntoView({block:'start',behavior:'instant'});const f=n===S.length-1?$('h2',S[n]):$('input:not(.sr)',S[n]);setTimeout(()=>f?.focus({preventScroll:true}),still?0:260)}};go(0,false)
  const check=()=>{const s=S[k],err=$('.err',s),need=$('[data-pick]',s);if(need&&!$('input:checked',s)){err.textContent=need.dataset.pick;return false}for(const f of $$('[data-need]',s)){const short=f.type==='tel'&&f.value.trim()&&!phoneOk(f.value);if(!f.value.trim()||short){err.textContent=short?'That number looks short. Check it once?':f.dataset.need;f.classList.add('bad');f.setAttribute('aria-invalid',true);f.focus();return false}f.classList.remove('bad');f.removeAttribute('aria-invalid')}if(err)err.textContent='';return true}
  form.addEventListener('input',e=>{const err=$('.err',S[k]);if(err)err.textContent='';e.target.classList.remove('bad')})
  form.addEventListener('click',e=>{if(e.target.closest('[data-next]')&&check())go(k+1);else if(e.target.closest('[data-back]'))go(k-1)})
  form.addEventListener('submit',async e=>{e.preventDefault();if(busy||done||!check())return;if(k<S.length-2)return go(k+1);const d=new FormData(form),b=$('.btn',S[k]),err=$('.err',S[k]),label=b.textContent;busy=true;b.disabled=true;b.textContent='Sending…'
    try{await saveLead({name:d.get('name').trim(),brand:d.get('brand').trim(),phone:d.get('phone').trim(),message:describe(d),source:form.dataset.source,trap:d.get('website')});done=performance.now();$('h2',S[S.length-1]).textContent=`Done, ${d.get('name').trim().split(' ')[0]}. We’ll call you within a day.`;go(S.length-1)}catch{err.textContent='That didn’t send. Try again, or call us on 70172 51443.'}b.disabled=false;b.textContent=label;busy=false})
  return{get step(){return k},get done(){return done}}
}
export function closing(){const c=$('#again .sky');if(!c)return;const on=seen(c);each(t=>{if(on())drawBars(c,Array.from({length:small()?16:44},(_,i)=>{const n=small()?16:44,x=i/n;return .16+.52*x*x+.07*Math.sin(i*1.3+t/1700)}),MOODS.day)})}
export {clamp,lerp,still,small,seen,each,drawBars,MOODS,mixPalette,$,$$}
