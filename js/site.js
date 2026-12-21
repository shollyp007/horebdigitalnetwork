{
const $=id=>document.getElementById(id);
$('yr').textContent=new Date().getFullYear();
// light on buttons
addEventListener('pointermove',e=>{const b=e.target.closest?.('.b');if(!b)return;const r=b.getBoundingClientRect();b.style.setProperty('--x',e.clientX-r.left+'px');b.style.setProperty('--y',e.clientY-r.top+'px');});
// current section in the menu
const links=[...document.querySelectorAll('nav a')];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id));}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section[id]').forEach(s=>io.observe(s));
// the book
const book=$('book'),stage=$('stage'),turns=[...document.querySelectorAll('.turn button')];let r=32,from=null;
const turn=v=>{r=v;book.style.setProperty('--r',v+'deg');const a=((v%360)+360)%360;turns.forEach(b=>{const d=Math.abs(((a-(+b.dataset.r+360)%360)+540)%360-180);b.setAttribute('aria-pressed',d<40);});};
turns.forEach(b=>b.addEventListener('click',()=>{const t=+b.dataset.r;turn(r+(((t-r)%360)+540)%360-180);}));
stage.addEventListener('pointerdown',e=>{from=[e.clientX,r];book.classList.add('drag');stage.setPointerCapture(e.pointerId);});
stage.addEventListener('pointermove',e=>{if(from)turn(from[1]+(e.clientX-from[0])*.55);});
for(const n of['pointerup','pointercancel'])stage.addEventListener(n,()=>{from=null;book.classList.remove('drag');});
turn(32);
// pinball loads only when someone wants to play
$('play').addEventListener('click',()=>{const f=document.createElement('iframe');f.src='play/pinball.html';f.title='Sholly Pinball';$('cab').replaceChildren(f);f.focus();});
// forms open the visitor's own email app
const TO='pastor@solaadeaga.com',val=id=>$(id).value.trim(),line=(l,v)=>v?l+': '+v:null;
const hook=(form,note,build)=>$(form).addEventListener('submit',e=>{e.preventDefault();const{subject,lines}=build(),n=$(note),a=document.createElement('a');
 a.href='mailto:'+TO;a.textContent=TO;n.replaceChildren('Your email app should open with your message ready. Press send there to finish. If nothing opens, copy your message and email it to ',a,'.');n.classList.add('on');
 location.href='mailto:'+TO+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(lines.filter(x=>x!==null).join('\r\n'));});
hook('invite','inv-note',()=>({subject:'Invitation to minister: '+(val('inv-org')||val('inv-name')),lines:[line('Name',val('inv-name')),line('Email',val('inv-email')),line('Church or organization',val('inv-org')),line('City and country',val('inv-place')),line('Type of event',val('inv-type')),line('Proposed dates',val('inv-dates')),'',val('inv-msg')]}));
hook('prayer','pr-note',()=>({subject:'Prayer request',lines:[line('Name',val('pr-name')),line('Email',val('pr-email')),'',val('pr-msg')]}));
}
