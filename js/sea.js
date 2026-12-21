/* The sea on the home page. Idea taken from Ascension: The Sonship, level 2:
   keep your eyes on the light and you walk; look away and you sink. */
{
const cv=document.getElementById('sea'),hero=document.getElementById('top'),btn=document.getElementById('hold'),out=document.getElementById('still');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const gl=cv.getContext('webgl',{antialias:false,alpha:false});
let calm=still?1:0,walk=still?.6:0,near=false,locked=still,seen=true,said=false,t0=performance.now(),T=0;

// headline letters ride the waves
const letters=[];
document.querySelectorAll('h1 .l').forEach((l,row)=>{const s=l.textContent;l.textContent='';[...s].forEach((c,k)=>{const i=document.createElement('i');i.textContent=c;l.append(i);letters.push([i,k,row]);});});

const wide=()=>innerWidth>860,place=()=>wide()?[.38,.24]:[0,.38];           // light, in units of canvas height from the centre
const lightPx=()=>{const r=cv.getBoundingClientRect(),[x,y]=place();return[r.left+r.width/2+x*r.height*(wide()?Math.min(1.5,r.width/r.height/1.75):1),r.top+r.height/2-y*r.height,r.height];};
const test=e=>{const[x,y,h]=lightPx();near=Math.hypot(e.clientX-x,e.clientY-y)<h*.17;};
hero.addEventListener('pointermove',test);hero.addEventListener('pointerdown',test);
hero.addEventListener('pointerleave',()=>near=false);
hero.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')near=false;});hero.addEventListener('pointercancel',()=>near=false);
const label=()=>{btn.textContent=locked?'Let the storm return':'Calm the sea';};
btn.addEventListener('click',()=>{locked=!locked;label();if(still){calm=locked?1:.1;walk=locked?.6:0;say();draw&&draw();}});label();
function say(){const now=calm>.9;if(now===said)return;said=now;out.textContent=now?'“Peace, be still.” Mark 4:39':'Hold your pointer or finger on the light, and the sea calms.';}
if(still)say();

let draw=null;
if(gl){
const vs='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const fs=`precision highp float;uniform vec2 R,L;uniform float T,C,W,H;
float h(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+17.;a*=.5;}return s;}
vec3 sky(vec2 p){float up=max(p.y-H,0.);
 vec3 st=mix(vec3(.10,.27,.32),vec3(.015,.06,.09),smoothstep(0.,.55,up));
 vec3 cl=mix(vec3(.98,.66,.42),vec3(.10,.27,.40),smoothstep(-.05,.5,up));
 vec3 c=mix(st,cl,C*.85);
 float q=fb(vec2(p.x*1.7/(up+.35)+T*mix(.10,.02,C),1.4/(up+.28)));
 c=mix(c,mix(vec3(.05,.11,.13),vec3(1.,.80,.62),C),smoothstep(.42,.78,q)*mix(.75,.38,C)*smoothstep(0.,.1,up));
 float d=length(p-L);
 c+=vec3(1.,.83,.5)*(.012/(d*d+.012))*mix(.42,.95,C);
 c+=vec3(1.,.95,.8)*smoothstep(.052,.034,d)*1.2;
 return c;}
float wave(vec2 w){float a=mix(1.,.16,C),s=0.;
 s+=sin(w.x*1.1+w.y*1.7+T*1.3)*.5;s+=sin(w.x*-2.3+w.y*2.6+T*1.9)*.27;s+=sin(w.x*3.9+w.y*4.7-T*2.4)*.14;
 s+=(n(w*2.7+T*.7)-.5)*.62;s+=(n(w*7.1-T*1.1)-.5)*.25;return s*a;}
float seg(vec2 p,vec2 a,vec2 b,float r1,float r2){vec2 q=p-a,e=b-a;float k=clamp(dot(q,e)/dot(e,e),0.,1.);return length(q-e*k)-mix(r1,r2,k);}
void main(){vec2 p=(gl_FragCoord.xy-.5*R)/R.y;vec3 c;
 float swell=(sin(p.x*3.+T*.8)*.012+sin(p.x*7.-T*1.3)*.006)*(1.-C);
 float hz=H+swell;
 if(p.y>hz)c=sky(p);
 else{float z=.16/(hz-p.y+.012);vec2 w=vec2(p.x*z*2.6,z*1.9);
  float e=.05*z*.35+.02,a=wave(w),dx=(wave(w+vec2(e,0))-a)/e,dy=(wave(w+vec2(0,e))-a)/e;
  float f=1./(1.+z*.25);
  vec2 r=vec2(p.x+dx*.055*f,hz+(hz-p.y)*.95+abs(dy)*.075*f+dy*.03*f);
  vec3 s=sky(r);float depth=smoothstep(0.,.5,hz-p.y);
  c=mix(s*.82,vec3(.012,.10,.13)+s*.16,mix(.25,.78,depth));
  c+=vec3(.35,.55,.55)*smoothstep(.45,.95,a)*(1.-C)*.55*f;
  float g=exp(-pow((p.x-L.x+dx*.03)/(.035+depth*.12),2.));
  c+=vec3(1.,.78,.4)*g*(.10+.5*C)*smoothstep(-.2,.7,dy*.3+n(w*vec2(3.,9.)+T*.6));
  for(int i=0;i<7;i++){float k=float(i)/7.,yy=mix(H-.32,H-.012,1.-pow(1.-k,1.6)),sc=(H-yy);
   vec2 q=(p-vec2(L.x+sin(k*9.)*.05*sc*3.,yy))/vec2(sc*.16,sc*.045);
   c+=vec3(1.,.82,.42)*exp(-dot(q,q))*smoothstep(k,k+.25,C*1.25)*.9;}
 }
 float y=H-mix(.225,.05,W),s=(H-y)*1.02;vec2 q=(p-vec2(L.x,y+(sin(T*1.6)*.02*(1.-C)-.33*(1.-smoothstep(0.,.7,C)))*s))/s;
 float st=sin(T*4.)*.045*step(.3,C)*(1.-step(.985,W));
 float m=min(length((q-vec2(0.,.90))*vec2(1.12,1.))-.072,seg(q,vec2(0.,.75),vec2(st,.10),.075,.135));
 m=min(m,seg(q,vec2(.05,.74),vec2(.15,mix(1.02,.46,smoothstep(0.,.6,C))),.036,.026));
 m=min(m,seg(q,vec2(-.05,.74),vec2(-.15,mix(1.0,.46,smoothstep(0.,.6,C))),.036,.026));
 float above=step(y-.0*s,p.y);
 float k=smoothstep(.012,-.006,m)*smoothstep(-.004,.012,p.y-y+sin(p.x*90.+T*3.)*.004*(1.-C));
 vec3 fig=mix(vec3(.02,.06,.08),vec3(.17,.09,.08),C);fig+=vec3(1.,.8,.45)*smoothstep(-.035,.0,m)*.75*(.4+.6*C);
 c=mix(c,fig,k);
 c*=1.-.35*smoothstep(.35,1.1,length(p*vec2(.75,1.)));
 c=c/(c+.72)*1.45;c+=(h(gl_FragCoord.xy+T)-.5)*.018;
 gl_FragColor=vec4(c,1.);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o;};
try{
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 const U=Object.fromEntries(['R','L','T','C','W','H'].map(k=>[k,gl.getUniformLocation(pr,k)]));
 let q=Math.min(devicePixelRatio||1,1.25);
 const size=()=>{const r=cv.getBoundingClientRect(),s=Math.min(q,1500/r.width);cv.width=r.width*s;cv.height=r.height*s;gl.viewport(0,0,cv.width,cv.height);if(still)draw&&draw();};
 draw=()=>{const[x,y,h]=lightPx(),r=cv.getBoundingClientRect(),e=calm*calm*(3-2*calm);
  gl.uniform2f(U.R,cv.width,cv.height);gl.uniform2f(U.L,(x-r.left-r.width/2)/h,-(y-r.top-h/2)/h);gl.uniform1f(U.H,wide()?.02:.25);gl.uniform1f(U.T,T);gl.uniform1f(U.C,e);gl.uniform1f(U.W,walk);gl.drawArrays(gl.TRIANGLES,0,3);};
 new ResizeObserver(size).observe(cv);size();
 // slower machines get a smaller picture instead of a jerky one
 let slow=0;hero.tune=dt=>{slow=dt>30?slow+1:Math.max(0,slow-1);if(slow>40&&q>.5){q*=.7;slow=0;size();}};
}catch(e){console.warn('Sea scene unavailable',e);draw=null;}
}
if(!still){
 new IntersectionObserver(([e])=>{seen=e.isIntersecting;}).observe(hero);
 let last=t0;
 const loop=now=>{requestAnimationFrame(loop);const dt=now-last;last=now;if(!seen||document.hidden)return;
  const d=Math.min(dt,60)/1000;T+=d;const on=near||locked;
  calm=Math.max(0,Math.min(1,calm+(on?d/1.7:-d/3.2)));
  walk=Math.max(0,Math.min(1,walk+(calm>.6?d/9:-d/2.5)));
  say();draw&&draw();hero.tune&&hero.tune(dt);
  const m=1-calm;for(const[i,k,r]of letters){const w=Math.sin(k*.55+r*1.3-T*1.9);i.style.transform=`translateY(${(w*m*.055).toFixed(3)}em) rotate(${(Math.cos(k*.55+r*1.3-T*1.9)*m*2.4).toFixed(2)}deg)`;}
 };requestAnimationFrame(loop);
}
window.__sea={set:(c,w)=>{calm=c;walk=w;locked=c>.5;T=7;draw&&draw();}};
}
