import {steps,closing,clamp,lerp,still,small,seen,each,drawBars,MOODS,mixPalette,$,$$} from './steps.js?v=5'
const sec=$('#volume'),c=$('canvas',sec),vol=$('#ads'),pull=$('.pull'),on=seen(sec);let lit=30,lift=0
const q=+new URLSearchParams(location.search).get('ads');if(q>=30&&q<=200)vol.value=q
const say=()=>{const n=+vol.value;$('.dial output').textContent=n;$('#cost').textContent=`₹${(n*15000).toLocaleString('en-IN')} a month`;$$('.n').forEach(e=>e.textContent=n)};vol.oninput=say;say()
const f=steps(sec,{describe:d=>`Volume needed: ${vol.value} videos a month | Monthly ad spend: ${d.get('spend')||'not said'}`,onStep:n=>pull.hidden=n>0})
// Every ad is a bar. The ones you ask for light up.
each(t=>{if(!on())return;const n=+vol.value;lit=still?n:lerp(lit,n,.12);const N=small()?50:100,want=f.done?1:f.step*.12;lift=still?want:lerp(lift,want,.05);const age=f.done?t-f.done:0
  const hs=[],gl=[];for(let i=0;i<N;i++){const a=(i+1)*200/N,o=clamp((lit-a)/(200/N)+1),x=i/N,h=(small()?.2:.24)+.16*x+.09*Math.sin(i*.42)*Math.cos(i*.17)+.05*Math.sin(i*1.7+t/1500);hs.push(h*lerp(.16,1,o)+lift*.12*o+(f.done?.2*Math.max(0,Math.sin(age/240-i*.17))*Math.exp(-age/2400):0));gl.push(lerp(.3,1,o))}
  drawBars(c,hs,mixPalette(MOODS.day,MOODS.dusk,clamp(f.step/3)),{glow:gl})})

// Tired ads: each bar fades with age. With enough new ones, the light never drops.
const tc=$('#tired canvas'),ton=seen(tc),seg=$$('.seg button');let per=8,ads=[],due=0,slot=0,t0=0
seg.forEach(b=>b.onclick=()=>{seg.forEach(o=>o.setAttribute('aria-pressed',o===b));per=+b.dataset.n;due=0})
const LIFE=5200,seat=()=>small()?24:48;const add=(t,age=0)=>{const n=seat();slot=(slot+7)%n;ads=ads.filter(a=>a.s!==slot);ads.push({s:slot,b:t-age,h:.5+.42*Math.abs(Math.sin(slot*1.9))})}
for(let i=0;i<30;i++)add(0,i*160)
each(t=>{if(!ton())return;const dt=Math.min(60,t-t0);t0=t;due-=dt;if(due<=0&&!still){add(t);due=per<20?1500:115}const n=seat(),hs=Array(n).fill(.03),gl=Array(n).fill(.18);ads=ads.filter(a=>t-a.b<LIFE);ads.forEach(a=>{if(a.s>=n)return;const g=clamp((t-a.b)/LIFE),up=clamp((t-a.b)/500),k=up*(1-g*g);hs[a.s]=Math.max(.03,a.h*k);gl[a.s]=lerp(.18,1,1-g*g)});drawBars(tc,hs,MOODS.day,{glow:gl,flat:true})})

const v=$('#founder video'),pb=$('#founder button');pb.onclick=()=>{v.controls=true;pb.hidden=true;v.play()};v.onended=()=>{v.controls=false;pb.hidden=false;pb.textContent='Play again'}
closing()
