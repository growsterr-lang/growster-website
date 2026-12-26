// Things every page shares: header, films, press line, team, the closing form.
import {A,clamp,lerp,ease,still,small,seen,each,pane,row,source,drawBars,MOODS} from './light.js'
export const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)]
const site=$('#site')

// Where the visitor came from is remembered until they write to us
const KEYS=['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid','gclid'];let utm={}
try{utm=JSON.parse(sessionStorage.getItem('utm')||'{}');const q=new URLSearchParams(location.search);KEYS.forEach(k=>{if(q.get(k))utm[k]=q.get(k)});sessionStorage.setItem('utm',JSON.stringify(utm))}catch{}
export const phoneOk=v=>{const d=v.replace(/\D/g,'');return d.length>=10&&d.length<=13}
/** Saves an enquiry where the team already sees them. Throws if it didn't save. */
export async function saveLead({name,brand,phone,message,source:from,trap}){
  if(trap)return;const r=await fetch(`${site.dataset.u}/rest/v1/leads`,{method:'POST',headers:{'Content-Type':'application/json',apikey:site.dataset.k,Authorization:`Bearer ${site.dataset.k}`,Prefer:'return=minimal'},body:JSON.stringify({name:name.slice(0,120),brand:(brand||'').slice(0,160),phone:phone.slice(0,24),message:`Source: ${from} | ${message}`.slice(0,900),utm_data:Object.keys(utm).length?utm:null})})
  if(!r.ok)throw new Error(r.status);window.fbq?.('track','Lead',{content_name:from})
}

const bar=$('#bar');let last=0
const chrome=()=>{const y=scrollY,on=$$('.frame').some(s=>{const r=s.getBoundingClientRect();return r.top<40&&r.bottom>40});bar.classList.toggle('light',on);bar.classList.toggle('solid',!on&&y>60&&!($('#wall')?.getBoundingClientRect().bottom>60));if(y>last+2&&y>innerHeight*.6)bar.classList.add('away');if(y<last-2||y<innerHeight*.5)bar.classList.remove('away');last=y}
addEventListener('scroll',chrome,{passive:true});chrome()
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){$('#ham').classList.add('go');o.disconnect()}},{threshold:.6}).observe($('footer'))

$$('.strips').forEach(b=>row(b,{slat:24,pace:300}))
if($('#faces'))row($('#faces'),{slat:20,pace:460})

// Films
const films=$('#films');if(films){const tabs=$$('.tabs button',films),p=pane($('canvas',films),source(tabs[0].dataset.src),{slat:30,top:.3}),box=$('dialog',films),b=$('.cap button',films);p.open=1;let now=0
  const pick=i=>{now=i;const t=tabs[i];tabs.forEach(o=>o.setAttribute('aria-pressed',o===t));$('.cap',films).classList.add('swap');setTimeout(()=>{$('.cap h3',films).textContent=t.textContent;$('.cap p',films).textContent=t.dataset.line;b.hidden=!t.dataset.yt;$('.cap',films).classList.remove('swap')},still?0:260);p.swap(source(t.dataset.src))}
  tabs.forEach((t,i)=>t.onclick=()=>pick(i));pick(0)
  const shut=()=>{$('div',box).replaceChildren();box.close()};b.onclick=()=>{const f=document.createElement('iframe');f.src=`https://www.youtube-nocookie.com/embed/${tabs[now].dataset.yt}?autoplay=1&rel=0&playsinline=1`;f.allow='autoplay; fullscreen; encrypted-media';f.title=tabs[now].textContent;$('div',box).replaceChildren(f);box.showModal()};$('button',box).onclick=shut;box.onclick=e=>{if(e.target===box)shut()};box.addEventListener('cancel',()=>$('div',box).replaceChildren())}

// Press: clippings on a line. They swing when it moves.
const line=$('.line');if(line){const cl=$$('a',line),A0=cl.map((_,i)=>({a:0,v:0,k:46+9*Math.sin(i*2.1),rest:Math.sin(i*1.7)*1.3}));let was=line.scrollLeft,on=seen(line),drag=null,moved=0
  line.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'){drag={x:e.clientX,s:line.scrollLeft};moved=0}});addEventListener('pointermove',e=>{if(drag){moved=Math.max(moved,Math.abs(e.clientX-drag.x));if(moved>4){line.classList.add('drag');line.scrollLeft=drag.s-(e.clientX-drag.x)}}});addEventListener('pointerup',()=>{drag=null;setTimeout(()=>line.classList.remove('drag'),0)});line.addEventListener('click',e=>{if(moved>6){e.preventDefault();moved=0}},true)
  line.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d&&e.target===line){e.preventDefault();line.scrollBy({left:d*340,behavior:still?'auto':'smooth'})}})
  cl.forEach((c,i)=>c.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'&&!drag)A0[i].v+=(e.offsetX<c.offsetWidth/2?-1:1)*16}))
  let t0=0;if(!still)each(t=>{const dt=Math.min(.04,(t-t0)/1000||.016);t0=t;if(!on())return;const x=line.scrollLeft,push=clamp((x-was)/dt,-2600,2600);was=x;A0.forEach((o,i)=>{const acc=-o.k*(o.a-o.rest)-2.6*o.v-push*.022;o.v+=acc*dt;o.a=clamp(o.a+o.v*dt,-13,13);cl[i].style.transform=`rotate(${o.a.toFixed(2)}deg)`})})
  const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('read');io.unobserve(x.target)}}),{threshold:.75});cl.forEach(c=>io.observe(c))}

// Closing form: every answer lifts the light
const ask=$('#ask');if(ask){const sky=$('.sky',ask.closest('section')),on=seen(sky),F=['#f-name','#f-brand','#f-phone'].map(s=>$(s)),out=$('.sent',ask),btn=$('button',ask);let glow=0,at=0,busy=false
  ask.onsubmit=async e=>{e.preventDefault();if(busy||at)return;const bad=F.filter(f=>!f.value.trim()||f.type==='tel'&&!phoneOk(f.value));F.forEach(f=>{const b=bad.includes(f);f.classList.toggle('bad',b);f.setAttribute('aria-invalid',b)});if(bad.length){bad[0].focus();out.textContent=bad[0].type==='tel'&&bad[0].value.trim()?'That number looks short. Check it once?':'Fill in the pink blanks and we’ll call you.';return}
    busy=true;btn.disabled=true;out.textContent='Sending…';try{await saveLead({name:F[0].value.trim(),brand:F[1].value.trim(),phone:F[2].value.trim(),message:`Needs: ${$('#f-need').value}`,source:ask.dataset.source,trap:ask.website.value});at=performance.now();btn.hidden=true;out.textContent=`Got it, ${F[0].value.trim().split(' ')[0]}. We’ll call you within a day.`}catch{btn.disabled=false;out.textContent='That didn’t send. Try again, or WhatsApp us on the link beside the button.'}busy=false}
  each(t=>{if(!on())return;const want=.32+F.filter(f=>f.value.trim()).length*.17+(at?.2:0);glow=still?want:lerp(glow,want,.05);const n=small()?16:44;drawBars(sky,Array.from({length:n},(_,i)=>{const x=i/n;return glow*(.18+.72*x*x+.1*Math.sin(i*1.3+t/1700)+(at?.25*Math.max(0,Math.sin((t-at)/260-i*.35))*Math.exp(-(t-at)/2600):0))}),MOODS.dusk)})}
