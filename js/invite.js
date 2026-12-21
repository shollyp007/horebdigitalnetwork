{
const $=i=>document.getElementById(i),v=i=>$(i).value.trim(),L=$('letter');
const F=['inv-name','inv-email','inv-org','inv-place','inv-type','inv-dates','inv-msg'];
const today=new Date().toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'});
const art=w=>/^[aeiou]/i.test(w)?'an ':'a ';
// parts: plain text, [text the visitor gave] or {blank: still to fill}
const say=()=>{const t=v('inv-type'),kind=t==='Other'?'gathering':t.toLowerCase(),k=(i,b)=>v(i)?[v(i)]:{blank:b};
 return[['Dear Pastor Adeaga,'],['We would be glad to welcome you to ',k('inv-org','our church'),' in ',k('inv-place','our city'),' for ',art(kind),[kind],...(v('inv-dates')?[' around ',[v('inv-dates')]]:[' on ',{blank:'our dates'}]),'.'],...(v('inv-msg')?[[[v('inv-msg')]]]:[[{blank:'About our gathering'}]]),['With thanks,\n',k('inv-name','Your name'),'\n',k('inv-email','Your email')]];};
const draw=()=>{const d=document.createElement('p');d.className='when';d.textContent=today;L.replaceChildren(d,...say().map(ps=>{const p=document.createElement('p');for(const x of ps){if(typeof x==='string')p.append(x);else{const e=document.createElement(Array.isArray(x)?'span':'em');e.textContent=Array.isArray(x)?x[0]:x.blank;p.append(e);}}return p;}));};
F.forEach(i=>$(i).addEventListener('input',draw));draw();
$('invite').addEventListener('submit',e=>{e.preventDefault();
 const text=say().map(ps=>ps.map(x=>typeof x==='string'?x:Array.isArray(x)?x[0]:x.blank==='About our gathering'?'':x.blank==='our dates'?'dates to be agreed':x.blank).join('')).filter(Boolean).join('\n\n');
 sendMail($('inv-note'),'Invitation to minister: '+(v('inv-org')||v('inv-name')),text);});
}
