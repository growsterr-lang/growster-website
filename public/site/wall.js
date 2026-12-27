import {A,clamp,lerp,ease,MOODS,fit,seen,still} from './light.js?v=4'
const MONTH=1500,VS='#version 300 es\nin vec2 p;void main(){gl_Position=vec4(p,0,1);}'
const FS=`#version 300 es
precision highp float;out vec4 o;
uniform sampler2D T,S,Q,X;uniform float sharp;uniform vec2 R,G;uniform float N,H,pan,gap,shade,low,dim,D;uniform vec3 C[5];
// One ad per tile. p is in pixels from the top left.
vec3 ad(vec2 p){float w=H*.5625;vec2 q=vec2((p.x-R.x*.5)/w+pan,(p.y-R.y*.5)/H+.5),c=floor(q),f=q-c;float id=mod(c.x+c.y*8.+240.,24.),sd=mod(c.x+c.y*79.+5120.,256.);vec2 e=min(f,1.-f)*vec2(w,H);float m=gap>0.?smoothstep(gap*.5-.5,gap*.5+.5,min(e.x,e.y)):1.;
 vec2 g=clamp(f,.006,.994);float k=fract(sin(dot(c,vec2(12.99,78.23)))*4375.85)*.86,far=smoothstep(k,k+.14,(300.-H/D)/110.);vec3 a=vec3(0),b=vec3(0);
 if(far<1.&&sharp>.5&&c.y==0.&&c.x>=0.&&c.x<G.x*G.y)a=textureGrad(X,(vec2(mod(c.x,G.x),floor(c.x/G.x))+g)/G,vec2(1./(w*G.x),0),vec2(0,1./(H*G.y))).rgb;
 else if(far<1.)a=textureGrad(T,(vec2(mod(id,6.),floor(id/6.))+g)/vec2(6.,4.),vec2(1./(w*6.),0),vec2(0,1./(H*4.))).rgb;
 if(far>0.)b=textureGrad(Q,(vec2(mod(sd,16.),floor(sd/16.))+g)/16.,vec2(1./(w*16.),0),vec2(0,1./(H*16.))).rgb;return mix(a,b,far)*m;}
vec3 ramp(float t){t=clamp(t,0.,1.);return t<.2?mix(C[0],C[1],t/.2):t<.4?mix(C[1],C[2],(t-.2)/.2):t<.62?mix(C[2],C[3],(t-.4)/.22):mix(C[3],C[4],min(1.,(t-.62)/.26));}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float sw=R.x/N,i=floor(p.x/sw),u=p.x/sw-i;vec2 st=texelFetch(S,ivec2(int(i),0),0).rg;float g=1.-st.r,L=st.g;
 float x=(i+.5)*sw+(u-.5)*sw*mix(1.,7.,g)+g*sin((u-.5)*3.1416)*sw*.8;vec3 s=ad(vec2(x,p.y));
 if(g>.01){float b=sw*.5*g;s=(s*2.+ad(vec2(x-b,p.y-9.*g))+ad(vec2(x+b,p.y+9.*g))+ad(vec2(x-b*2.1,p.y+21.*g))+ad(vec2(x+b*2.1,p.y-21.*g)))/6.;}
 float l=dot(s,vec3(.3,.55,.15)),t=(R.y-p.y)/R.y/max(L*1.4,.001);
 vec3 light=ramp(t-(l-.35)*.42)*(.42+l*1.25)*(1.-smoothstep(.6,1.,t));vec3 glass=light+s*.05*(1.-smoothstep(.9,1.25,t));
 glass*=1.-.5*smoothstep(.4,1.,u);glass+=light*.35*smoothstep(.14,0.,u);
 vec3 c=mix(s*(1.-.3*g),glass,smoothstep(0.,.75,g));
 float a=smoothstep(-.12,.66,p.x/R.x),d=smoothstep(.2,.62,p.y/R.y);c*=mix(1.,mix(a,d,low),shade);c*=1.-dim*mix(1.,.55,p.x/R.x);
 c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.018;o=vec4(c,1);}`

/** The opening: ads behind ribbed glass, then a whole month of them. */
export function startWall(sec,el){
  const [b1,b2,b3]=['.b1','.b2','.b3'].map(s=>sec.querySelector(s)),hint=sec.querySelector('.hint'),count=sec.querySelector('#count'),on=seen(sec)
  const show=(e,o,y=0)=>{e.style.opacity=o;e.style.visibility=o<.01?'hidden':'visible';e.style.transform=`translateY(${y}px)`}
  const gl=el.getContext('webgl2',{antialias:false,powerPreference:'high-performance'})
  let U,tex,st,qt,xt,ok=false,crisp=false;const open=new Float32Array(96),tall=new Float32Array(96),bytes=new Uint8Array(96*4)
  if(gl){const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));return x},p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)
    U=n=>gl.getUniformLocation(p,n);const u={};['T','S','Q','X','G','sharp','D','R','N','H','pan','gap','shade','low','dim','C'].forEach(n=>u[n]=U(n));U=u
    const mk=(unit,min,mag)=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,x);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,min);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,mag);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return x};tex=mk(0,gl.LINEAR_MIPMAP_LINEAR,gl.LINEAR);st=mk(1,gl.NEAREST,gl.NEAREST);qt=mk(2,gl.LINEAR_MIPMAP_LINEAR,gl.LINEAR);xt=mk(3,gl.LINEAR_MIPMAP_LINEAR,gl.LINEAR);gl.uniform1i(U.X,3);gl.uniform1i(U.T,0);gl.uniform1i(U.S,1);gl.uniform1i(U.Q,2);const px=new Uint8Array([18,12,34,255]);[[0,tex],[2,qt],[3,xt]].forEach(([u,x])=>{gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,px);gl.generateMipmap(gl.TEXTURE_2D)})
    const im=new Image();im.onload=()=>{gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,qt);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D)};im.src=A+'month.webp'}
  // Three films, each fetched and played only while it is on screen: sharp ads up close, two dozen as you pull back, then a month of tiny ones
  const film=n=>{const v=Object.assign(document.createElement('video'),{muted:true,loop:true,playsInline:true,preload:'auto'});v.setAttribute('muted','');v.name=A+n+'.mp4';v.fresh=true;if(v.requestVideoFrameCallback){v.told=true;const f=()=>{v.fresh=true;v.requestVideoFrameCallback(f)};v.requestVideoFrameCallback(f)}return v},lite=innerWidth<760||navigator.connection?.saveData,cut=lite?'-s':''
  const hero=film('open'+cut),vid=film('ads'+cut),month=film('month'+cut);let P0=0,Z=0
  const go=()=>{const live=!still&&on()&&!document.hidden;[[hero,true,Z<.4],[vid,P0>.01||pan>1,Z<.55],[month,P0>.06,Z>.25]].forEach(([v,load,want])=>{if(load&&!v.src&&on())v.src=v.name;if(!v.src)return;want=want&&live;if(want&&v.paused)v.play().catch(()=>{});if(!want&&!v.paused)v.pause()})};addEventListener('pointerdown',()=>go())
  let px=-1,py=0,lastMove=-9e9,frame=0,pan=0,prev=0,cap=innerWidth<760?2:Math.min(2,devicePixelRatio||1),slow=0;setInterval(go,250);go();const move=e=>{const r=el.getBoundingClientRect();px=(e.clientX-r.left)/r.width;lastMove=performance.now()};sec.addEventListener('pointermove',move);sec.addEventListener('pointerdown',move);sec.addEventListener('touchmove',e=>move(e.touches[0]),{passive:true})
  const tick=t=>{
    if(!still)requestAnimationFrame(tick);if(!on()&&!still)return
    const r=sec.getBoundingClientRect(),P=clamp(-r.top/(r.height-innerHeight)),seg=(a,b)=>ease(clamp((P-a)/(b-a))),small=innerWidth<760
    const wave=clamp((P-.09)/.19),zoom=seg(.4,.68),shut=0;P0=P;Z=zoom
    show(b1,1-seg(.03,.11),-60*seg(.03,.11));show(hint,1-seg(.01,.06));show(b2,seg(.24,.29)*(1-seg(.36,.41)),26*(1-seg(.24,.29)));show(b3,seg(.46,.54),30*(1-seg(.46,.54)))
    if(!gl||(!ok&&vid.readyState<2&&hero.readyState<2&&!still))return
    if(prev&&!still){slow=lerp(slow,Math.min(80,t-prev),.03);if(slow>25&&cap>1&&t>5000){cap=Math.max(1,cap*.75);slow=0}}const d=fit(el,cap),W=el.width,H=el.height,end=Math.sqrt(W*H/(.5625*MONTH)),h=Math.exp(lerp(Math.log(H*1.02),Math.log(end),zoom));count.textContent=Math.max(1,Math.min(MONTH,Math.round(W*H/(.5625*h*h)))).toLocaleString('en-IN')
    const N=clamp(Math.round(W/d/(small?26:38)),10,90),dt=Math.min(50,t-prev||16);prev=t;pan+=dt*.000035*(1-zoom)
    const idle=t-lastMove>2600,eye=idle?(small?.5+.36*Math.sin(t/2300):.72+.22*Math.sin(t/3100)*Math.cos(t/5300)):px,reach=(small?.12:.075)*(idle?.85:1)
    for(let i=0;i<N;i++){const x=(i+.5)/N,q=(x-eye)/reach,hover=(1-zoom)*Math.exp(-q*q*q*q)*(idle&&still?0:1),w=ease(clamp(wave*1.7-x*.7)),want=Math.max(hover,w)*(1-ease(clamp(shut*1.8-(1-x)*.8)));open[i]=still?want:lerp(open[i],want,want>open[i]?.16:.045)
      const prof=(small?.5:.3)+(small?.24:.58)*Math.pow(x,1.35)+.1*Math.sin(i*1.9)*Math.cos(i*.53)+(still?0:.035*Math.sin(t/1400+i*.6));tall[i]=lerp(prof,1.35,w*(1-shut))*(1-ease(clamp(shut*1.9-(1-x)*.55-.45)));bytes[i*4]=open[i]*255;bytes[i*4+1]=clamp(tall[i]/1.4)*255}
    frame++;const put=(v,u,x)=>{if(v.readyState<2||!(still||(v.told?v.fresh:frame%2)))return false;v.fresh=false;gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,v);gl.generateMipmap(gl.TEXTURE_2D);if(!ok){ok=true;el.style.backgroundImage='none'}return true}
    if(zoom<.45&&put(hero,3,xt))crisp=true;if(zoom<.6)put(vid,0,tex);if(zoom>.2)put(month,2,qt)
    gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,st);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,96,1,0,gl.RGBA,gl.UNSIGNED_BYTE,bytes)
    const hr=new Date().getHours(),mood=hr>=5&&hr<9?MOODS.dawn:hr>=18&&hr<22?MOODS.dusk:MOODS.day
    gl.viewport(0,0,W,H);gl.uniform2f(U.R,W,H);gl.uniform2f(U.G,lite?2:3,2);gl.uniform1f(U.N,N);gl.uniform1f(U.H,h);gl.uniform1f(U.D,d);gl.uniform1f(U.sharp,crisp?1:0);gl.uniform1f(U.pan,pan+2.1);gl.uniform1f(U.gap,Math.min(6,zoom*9,h*.03/d+1)*d*(zoom>0?1:0));gl.uniform1f(U.shade,1-seg(.1,.24));gl.uniform1f(U.low,small?1:0);gl.uniform1f(U.dim,Math.max(.62*seg(.23,.28)*(1-seg(.38,.44)),.7*seg(.46,.6)));gl.uniform3fv(U.C,mood.flat().map(v=>v/255));gl.drawArrays(gl.TRIANGLES,0,3)
  }
  if(still){addEventListener('scroll',()=>tick(0),{passive:true});setInterval(()=>tick(0),500);tick(0)}else requestAnimationFrame(tick)
}
