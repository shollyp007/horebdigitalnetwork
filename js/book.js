{
const cv=document.getElementById('room'),c=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
// what is in the room, as outlines. You only find it by sound.
const S=[ // path, x, y, scale
 ['M10 90 Q14 62 50 58 L92 30 Q100 22 128 22 L188 22 Q206 22 220 34 L248 58 Q296 62 300 78 L302 98 L276 98 A24 24 0 0 0 228 98 L98 98 A24 24 0 0 0 50 98 L12 98 Z M104 54 L126 34 L160 34 L160 56 Z M170 34 L190 34 L214 56 L170 56 Z M54 98 a20 20 0 1 0 40 0 a20 20 0 1 0 -40 0 M232 98 a20 20 0 1 0 40 0 a20 20 0 1 0 -40 0',545,335,1.35],
 ['M0 24 Q0 16 8 16 L112 16 Q120 16 120 24 L120 88 Q120 96 112 96 L8 96 Q0 96 0 88 Z M40 16 L40 6 Q40 0 46 0 L74 0 Q80 0 80 6 L80 16 M0 48 L120 48 M24 42 h12 v12 h-12 Z M84 42 h12 v12 h-12 Z',400,415,.95],
 ['M0 0 h210 v70 h-210 Z M30 0 v70 M60 0 v70 M90 0 v70 M120 0 v70 M150 0 v70 M180 0 v70 M22 0 v42 h15 v-42 M52 0 v42 h15 v-42 M112 0 v42 h15 v-42 M142 0 v42 h15 v-42 M172 0 v42 h15 v-42',50,440,1.2],
 ['M22 0 a18 20 0 1 0 .1 0 M4 48 Q22 38 40 48 L48 110 L38 112 L36 200 L24 200 L22 130 L20 200 L8 200 L6 112 L-4 110 Z M40 60 L78 66 L78 60 L98 60 L98 68 L84 69 L82 78 L74 78 L74 74 L40 72',470,190,1.0],
 ['M22 0 a18 20 0 1 0 .1 0 M4 48 Q22 38 40 48 L48 110 L38 112 L36 200 L24 200 L22 130 L20 200 L8 200 L6 112 L-4 110 Z',905,175,1.15],
 ['M22 0 a18 20 0 1 0 .1 0 M4 48 Q22 38 40 48 L48 110 L38 112 L36 200 L24 200 L22 130 L20 200 L8 200 L6 112 L-4 110 Z M4 60 L-34 66 L-34 60 L-54 60 L-54 68 L-40 69 L-38 78 L-30 78 L-30 74 L4 72',835,130,.8],
 ['M0 500 L1000 500',0,42,1]];
const P=[];
for(const[d,x,y,k]of S){const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);const L=p.getTotalLength();for(let s=0;s<L;s+=3.2/k){const q=p.getPointAtLength(s);P.push([x+q.x*k+(Math.random()-.5)*1.6,y+q.y*k+(Math.random()-.5)*1.6,Math.random()]);}}
let W,H,k,ox,oy,dpr,rings=[],seen=true;
const size=()=>{dpr=Math.min(devicePixelRatio||1,1.5);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;k=W<700?H*.6/560:Math.max(W/1000,H/620);ox=W<700?W-960*k:(W-1000*k)/2;oy=H-572*k;if(still)draw(0);};
let ac;
const note=(x,y)=>{try{ac=ac||new AudioContext();const N=[220,261.6,293.7,329.6,392,440,523.3,587.3,659.3,784],f=N[Math.min(9,Math.max(0,x/W*10|0))],t=ac.currentTime,g=ac.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.11,t+.006);g.gain.exponentialRampToValueAtTime(.0004,t+2.2);g.connect(ac.destination);for(const[m,a]of[[1,1],[2,.35],[3.01,.12]]){const o=ac.createOscillator(),h=ac.createGain();o.frequency.value=f*m;h.gain.value=a;o.connect(h).connect(g);o.start(t);o.stop(t+2.3);}}catch{}};
const ring=(x,y,p)=>{rings.push({x,y,t:performance.now(),p});if(rings.length>7)rings.shift();};
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;note(x,y);if(!still)ring(x,y,1);});
let lx=0,ly=0;cv.addEventListener('pointermove',e=>{if(still||e.pointerType!=='mouse')return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(Math.hypot(x-lx,y-ly)>150){lx=x;ly=y;ring(x,y,.38);}});
function draw(now){c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
 rings=rings.filter(r=>now-r.t<5200);
 for(const r of rings){const a=Math.max(0,(now-r.t)/1000),R=a*W*.42*(.5+.5*r.p),o=Math.max(0,.34*r.p*(1-a/2.6));if(o>0){c.strokeStyle=`rgba(245,200,28,${o})`;c.lineWidth=1.5;c.beginPath();c.arc(r.x,r.y,R,0,7);c.stroke();}}
 for(const[x,y,q]of P){const X=ox+x*k,Y=oy+y*k;let v=still?.7:.035;
  for(const r of rings){const a=(now-r.t)/1000,sp=W*.42*(.5+.5*r.p),dt=a-Math.hypot(X-r.x,Y-r.y)/sp;if(dt>0)v=Math.max(v,r.p*Math.exp(-dt*(.9+q*.8)));}
  c.fillStyle=`rgba(244,238,218,${v})`;const s=1.3+v*1.3;c.fillRect(X,Y,s,s);}}
new ResizeObserver(size).observe(cv);size();
if(!still){new IntersectionObserver(([e])=>seen=e.isIntersecting).observe(cv);let n=0;setTimeout(()=>ring(W*.62,H*.72,1),500);
 (function loop(t){requestAnimationFrame(loop);if(!seen||document.hidden)return;if(!rings.length&&t-n>1500){n=t;ring(W*(.3+Math.random()*.6),H*(.55+Math.random()*.3),1);}draw(t);})(0);}
const book=document.getElementById('book'),stage=document.getElementById('stage'),turns=[...document.querySelectorAll('.turn button')];let r=32,from=null;
const turn=v=>{r=v;book.style.setProperty('--r',v+'deg');const a=((v%360)+360)%360;turns.forEach(b=>{const d=Math.abs(((a-(+b.dataset.r+360)%360)+540)%360-180);b.setAttribute('aria-pressed',d<40);});};
turns.forEach(b=>b.addEventListener('click',()=>{const t=+b.dataset.r;turn(r+(((t-r)%360)+540)%360-180);}));
stage.addEventListener('pointerdown',e=>{from=[e.clientX,r];book.classList.add('drag');stage.setPointerCapture(e.pointerId);});
stage.addEventListener('pointermove',e=>{if(from)turn(from[1]+(e.clientX-from[0])*.55);});
for(const n of['pointerup','pointercancel'])stage.addEventListener(n,()=>{from=null;book.classList.remove('drag');});
turn(32);
}
