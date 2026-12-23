{
const cv=document.getElementById('wheat'),c=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;let W,H,S=[],px=-999,pv=0,seen=true;
const size=()=>{const d=Math.min(devicePixelRatio||1,1.5);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);S=[];const n=Math.min(260,W/5.2|0);for(let i=0;i<n;i++){const z=i/n;S.push({x:Math.random()*(W+60)-30,h:H*(.15+Math.random()*.09+z*.10),z,b:0,v:0,p:Math.random()*6});}draw(0);};
const C=['#a9791f','#c4902a','#dba93a','#efc356'];
function draw(t){c.clearRect(0,0,W,H);c.lineCap='round';
 for(const s of S){const w=still?.05:.10*Math.sin(t*1.1+s.x*.007+s.p*.15)+.04*Math.sin(t*2.7+s.p);const a=w+s.b,tx=s.x+Math.sin(a)*s.h,ty=H-Math.cos(a)*s.h,q=.7+s.z*.9,col=C[s.z*3.99|0];
  c.strokeStyle=col;c.lineWidth=1.6*q;c.beginPath();c.moveTo(s.x,H+4);c.quadraticCurveTo(s.x,H-s.h*.55,tx,ty);c.stroke();
  const ux=Math.sin(a*1.7),uy=-Math.cos(a*1.7);c.fillStyle=col;c.strokeStyle=col;c.lineWidth=.8*q;
  for(let k=0;k<7;k++)for(const e of[-1,1]){const X=tx+ux*k*6*q-uy*e*3*q,Y=ty+uy*k*6*q+ux*e*3*q;c.beginPath();c.ellipse(X,Y,5*q,2.3*q,Math.atan2(uy,ux)+e*.45,0,7);c.fill();if(k>2){c.beginPath();c.moveTo(X,Y);c.lineTo(X+ux*17*q-uy*e*6*q,Y+uy*17*q+ux*e*6*q);c.stroke();}}}}
new ResizeObserver(size).observe(cv);size();
cv.parentElement.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left;pv=Math.max(-40,Math.min(40,x-px))*(px<-900?0:1);px=x;if(!still)for(const s of S){const d=Math.abs(s.x-x);if(d<130)s.v+=pv*.0045*(1-d/130);}});
new IntersectionObserver(([e])=>seen=e.isIntersecting).observe(cv);
if(!still)(function loop(t){requestAnimationFrame(loop);if(!seen||document.hidden)return;for(const s of S){s.v+=-s.b*.02;s.v*=.94;s.b=Math.max(-.9,Math.min(.9,s.b+s.v));}draw(t/1000);})(0);
}
// copy buttons for the Zelle tag and the Naira account number
{
const out=document.querySelector('.done');
for(const b of document.querySelectorAll('.copy'))b.addEventListener('click',async()=>{
 const v=b.dataset.copy,label=b.textContent;
 try{await navigator.clipboard.writeText(v);}catch{const t=document.createElement('textarea');t.value=v;document.body.append(t);t.select();try{document.execCommand('copy')}catch{}t.remove();}
 b.textContent='Copied';b.classList.add('ok');if(out)out.textContent=v+' copied.';
 setTimeout(()=>{b.textContent=label;b.classList.remove('ok');},2200);
});
}
