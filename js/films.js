{
const F={ela:{t:'Ela',d:'A gospel period film, written and directed by Olusola S. Adeaga.',i:'/images/film-ela.jpg',y:'z5b8JrcUbAw',p:'Play the film'},
 girl:{t:'Once Upon A Little Girl',d:'A gospel film by Olusola S. Adeaga.',i:'/images/film-once-upon-a-little-girl.jpg',y:'U4zSuq6bp0k',p:'Play the trailer'}};
const $=i=>document.getElementById(i),scr=$('screen'),T=[...document.querySelectorAll('.ticket')],still=matchMedia('(prefers-reduced-motion: reduce)').matches;let cur='ela',busy=0;
const img=()=>{scr.classList.remove('playing');const m=new Image;m.src=F[cur].i;m.alt='Poster for '+F[cur].t;$('pic').replaceChildren(m);};
const fill=()=>{const f=F[cur];img();$('title').textContent=f.t;$('desc').textContent=f.d;$('playf').textContent=f.p;$('yt').href='https://youtu.be/'+f.y;document.querySelector('.glow').style.backgroundImage=`url(${f.i})`;};
const open=()=>scr.classList.remove('shut');
setTimeout(open,still?0:450);
T.forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.f;T.forEach(x=>x.setAttribute('aria-pressed',x===b));scrollTo({top:0,behavior:still?'auto':'smooth'});if(k===cur)return;cur=k;const id=++busy;scr.classList.add('shut');setTimeout(()=>{if(id!==busy)return;fill();setTimeout(open,200);},still?0:1300);}));
$('playf').addEventListener('click',()=>{scr.classList.add('playing');const f=document.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+F[cur].y+'?autoplay=1&rel=0';f.title=F[cur].t;f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';$('pic').replaceChildren(f);f.focus();});
}
