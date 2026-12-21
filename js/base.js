{
document.getElementById('yr').textContent=new Date().getFullYear();
addEventListener('pointermove',e=>{const b=e.target.closest?.('.b');if(!b)return;const r=b.getBoundingClientRect();b.style.setProperty('--x',e.clientX-r.left+'px');b.style.setProperty('--y',e.clientY-r.top+'px');});
// the next page opens out from the place you pressed
addEventListener('click',e=>{const a=e.target.closest?.('a[href^="/"]');if(!a)return;const r=a.getBoundingClientRect(),x=e.detail?e.clientX:r.left+r.width/2,y=e.detail?e.clientY:r.top+r.height/2;try{sessionStorage.setItem('from',x/innerWidth*100+'% '+y/innerHeight*100+'%');}catch{}});
const m=document.getElementById('menu'),root=document.documentElement;
const set=o=>{root.classList.toggle('open',o);m.setAttribute('aria-expanded',o);m.textContent=o?'Close':'Menu';};
m.addEventListener('click',()=>set(!root.classList.contains('open')));
addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('open')){set(false);m.focus();}});
addEventListener('pageshow',()=>set(false));
// forms open the visitor's own email app
const TO='pastor@solaadeaga.com';
window.sendMail=(note,subject,body)=>{const a=document.createElement('a');a.href='mailto:'+TO;a.textContent=TO;
 note.replaceChildren('Your email app should open with your message ready. Press send there to finish. If nothing opens, copy your message and email it to ',a,'.');note.classList.add('on');
 location.href='mailto:'+TO+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body.replace(/\n/g,'\r\n'));};
}
