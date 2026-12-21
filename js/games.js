{
const t=document.getElementById('table'),cv=document.getElementById('ball'),c=cv.getContext('2d'),B=[...document.querySelectorAll('.bump')],out=document.getElementById('pts');
let W,H,dpr,b=[],r=15,x,y,vx=260,vy=140,score=0,seen=true,trail=[];
const size=()=>{W=t.clientWidth;H=t.clientHeight;dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr;const tr=t.getBoundingClientRect();b=B.map(e=>({e,x:e.offsetLeft,y:e.offsetTop,r:e.offsetWidth/2+5}));r=W<700?12:16;if(x===undefined||x>W||y>H){x=W*.5;y=H*.2;}draw();};
const ball=()=>{const g=c.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(.45,'#c5ccd6');g.addColorStop(1,'#4d5563');c.fillStyle='#24102f40';c.beginPath();c.arc(x+5,y+8,r,0,7);c.fill();c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();};
function draw(){c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);trail.forEach(([a,d],i)=>{c.fillStyle=`rgba(31,111,196,${i/trail.length*.28})`;c.beginPath();c.arc(a,d,r*i/trail.length,0,7);c.fill();});ball();}
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;let on=!still;
t.addEventListener('click',e=>{if(e.target.closest('a'))return;const q=t.getBoundingClientRect(),dx=e.clientX-q.left-x,dy=e.clientY-q.top-y,d=Math.hypot(dx,dy)||1;vx=dx/d*980;vy=dy/d*980;on=true;});
new ResizeObserver(size).observe(t);size();document.fonts.ready.then(size);
new IntersectionObserver(([e])=>seen=e.isIntersecting).observe(t);
let last=0;(function loop(n){requestAnimationFrame(loop);const dt=Math.min(n-last,40)/1000;last=n;if(!on||!seen||document.hidden)return;
 for(let s=0;s<4;s++){const h=dt/4;x+=vx*h;y+=vy*h;
  if(x<r){x=r;vx=Math.abs(vx);}if(x>W-r){x=W-r;vx=-Math.abs(vx);}if(y<r){y=r;vy=Math.abs(vy);}if(y>H-r-14){y=H-r-14;vy=-Math.abs(vy);}
  for(const o of b){const dx=x-o.x,dy=y-o.y,d=Math.hypot(dx,dy)||1;if(d<o.r+r){const nx=dx/d,ny=dy/d,v=vx*nx+vy*ny;x=o.x+nx*(o.r+r);y=o.y+ny*(o.r+r);if(v<0){vx-=2*v*nx;vy-=2*v*ny;vx*=1.12;vy*=1.12;}score+=+o.e.dataset.p;out.textContent=score.toLocaleString('en-US');o.e.classList.add('hit');clearTimeout(o.t);o.t=setTimeout(()=>o.e.classList.remove('hit'),180);}}}
 const v=Math.hypot(vx,vy),f=v>330?Math.pow(.62,dt):v<200?1.03:1;vx*=f;vy*=f;if(v>1200){vx*=1200/v;vy*=1200/v;}
 trail.push([x,y]);if(trail.length>12)trail.shift();draw();})(0);
document.getElementById('play').addEventListener('click',()=>{const f=document.createElement('iframe');f.src='/play/pinball.html';f.title='Sholly Pinball';document.getElementById('cab').replaceChildren(f);f.focus();});
}
