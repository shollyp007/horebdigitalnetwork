{
const $=i=>document.getElementById(i),v=i=>$(i).value.trim(),R=document.documentElement.style,still=matchMedia('(prefers-reduced-motion: reduce)').matches;
// the light grows as you write
let goal=.42,g=.42,sent=false;
const set=()=>{goal=sent?1:.42+.45*(1-Math.exp(-v('pr-msg').length/140));if(still){g=goal;paint(0);}};
const paint=t=>{const n=still?0:Math.sin(t*7.3)*.5+Math.sin(t*12.1+1)*.3+Math.sin(t*3.1)*.4;R.setProperty('--g',(g+n*.012).toFixed(4));R.setProperty('--fs',(.72+g*.42).toFixed(3));R.setProperty('--fy',(.66+g*.62+n*.035).toFixed(3));R.setProperty('--sk',(n*1.8).toFixed(2)+'deg');};
$('pr-msg').addEventListener('input',set);paint(0);
if(!still)(function loop(t){requestAnimationFrame(loop);if(document.hidden)return;g+=(goal-g)*.03;paint(t/1000);})(0);
$('prayer').addEventListener('submit',e=>{e.preventDefault();sent=true;set();const b=[];if(v('pr-name'))b.push('Name: '+v('pr-name'));if(v('pr-email'))b.push('Email: '+v('pr-email'));sendMail($('pr-note'),'Prayer request',b.join('\n')+(b.length?'\n\n':'')+v('pr-msg'));});
}
