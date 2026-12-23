"""Builds the pages of solaadeaga.com. Run from the repo root: python3 tools/build.py
The header, menu and footer live here once; each page has its own body, css/<page>.css and js/<page>.js."""
import os
NAV=[('about','About'),('book','Book'),('films','Films'),('invite','Invite'),('prayer','Prayer'),('give','Give')]
F='https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,100..900&family=Instrument+Sans:wght@400..700'
DOOR='https://fonts.googleapis.com/css2?family=Sofia+Sans+Extra+Condensed:wght@900&family=Gloock&family=Young+Serif&family=Bricolage+Grotesque:wght@800&family=Newsreader:wght@500&family=Alfa+Slab+One&text=BokFilmsAbutInvePryG&display=swap'
def page(slug,title,desc,font,body,js,extra='',head=''):
    nav=''.join(f'<a href="/{s}"{" aria-current=\"page\"" if s==slug else ""}{" class=\"give\"" if s=="give" else ""}>{n}</a>' for s,n in NAV)
    u=slug and '/'+slug
    h=f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="https://www.solaadeaga.com{u or '/'}">
<link rel="icon" href="/images/icon.jpg">
<script>{head}try{{const f=(sessionStorage.getItem('from')||'50% 50%').split(' '),s=document.documentElement.style;s.setProperty('--vx',f[0]);s.setProperty('--vy',f[1])}}catch{{}}</script>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="{F}{font}&display=swap">{extra}
<link rel="stylesheet" href="/css/base.css">
<link rel="stylesheet" href="/css/{slug or 'home'}.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="w"><b><a href="/">Olusola S. Adeaga</a></b><a class="hgive" href="/give">Give</a><button id="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Main">{nav}</nav></div></header>
<main id="main">
{body.strip()}
</main>
<footer><div class="w"><p>Invitations and prayer: <a href="mailto:pastor@solaadeaga.com">pastor@solaadeaga.com</a></p><p>Films: <a href="mailto:film@solaadeaga.com">film@solaadeaga.com</a></p><div class="soc"><a href="https://www.youtube.com/@Solaadeaga">Films on YouTube</a><a href="https://www.youtube.com/@olusolaadeaga">Teaching on YouTube</a><a href="https://www.facebook.com/olusolaadeaga/">Facebook</a><a href="https://www.instagram.com/olusolaadeaga/">Instagram</a><a href="https://x.com/Solaadeaga">X</a></div><p>Company: <a href="https://www.horebdigitalnetwork.com">Horeb Digital Network</a></p><p><a class="fgive" href="/give">Give to the ministry</a></p><p class="end">© <span id="yr"></span> Olusola S. Adeaga</p></div></footer>
<script src="/js/base.js"></script>
{''.join(f'<script src="/js/{j}.js"></script>' for j in js)}
</body></html>
'''
    p=os.path.join(slug,'index.html') if slug else 'index.html'
    if slug: os.makedirs(slug,exist_ok=True)
    open(p,'w').write(h)

L=''.join(f'<span class="l" aria-hidden="true">{x}</span>' for x in ['Creation is','waiting for','the sons','of God.'])
DOORS=[('about','About','Who he is and what he does'),('book','Book','Blind Angel, a novel to read or hear'),('films','Films','Gospel films, on screen now'),('invite','Invite','Ask him to come and minister'),('prayer','Prayer','Send a request in confidence'),('give','Give','Partner with the ministry')]
# links shared before the site had separate pages still land in the right place
OLD="const o={'#give':'/give','#contact':'/invite','#preach':'/about','#write':'/book','#film':'/films','#build':'/games','#about':'/about','#invite':'/invite','#invite-prayer':'/invite','#prayer':'/prayer'}[location.hash];if(o)location.replace(o);"
page('','Olusola S. Adeaga','The ministry of Olusola S. Adeaga: preaching, books and gospel films on the power of God, the restoration of all things and the sons of God.','',f'''
<section id="top"><canvas id="sea" aria-hidden="true"></canvas><div class="w">
<h1 aria-label="Creation is waiting for the sons of God.">{L}</h1>
<p>Romans 8:19 is the heart of this ministry. Olusola S. Adeaga shares it through preaching, books and films.</p>
<div class="row"><a class="b" href="/invite">Invite to minister</a><a class="b line" href="/give">Partner with us</a><button class="b line" id="hold" type="button">Calm the sea</button></div>
<div class="still" id="still" role="status">Hold your pointer or finger on the light, and the sea calms.</div></div></section>
<div class="doors">{''.join(f'<a class="{s}" href="/{s}"><i></i><b>{n}</b><span>{d}</span></a>' for s,n,d in DOORS)}</div>
''',['sea'],f'\n<link rel="stylesheet" href="{DOOR}">',OLD)

page('book','Blind Angel, a novel by Olusola Adeaga','Lara is blind, pregnant and a gifted musician, with enemies she cannot see. Read Blind Angel on Amazon or listen on Audible.','&family=Sofia+Sans+Extra+Condensed:wght@900','''
<section class="dark"><canvas id="room" aria-hidden="true"></canvas><div class="w"><h1>Blind Angel</h1><p>Lara cannot see who is in the room. Press anywhere in the dark and listen.</p></div></section>
<section class="story band"><div class="w">
<div><div class="stage" id="stage"><div class="book" id="book" role="img" aria-label="The novel Blind Angel by Olusola Adeaga, shown as a book you can turn"><div class="front"></div><div class="back"></div><div class="spine"></div><div class="edge"></div></div></div>
<div class="row turn"><button type="button" data-r="0">Front</button><button type="button" data-r="90">Spine</button><button type="button" data-r="180">Back</button></div></div>
<div><h2>One bad night, one briefcase</h2><p>Lara is blind, pregnant and a gifted musician. One bad night puts a Mafia briefcase in her car and a gunfight around her, with enemies she cannot see.</p>
<div class="row"><a class="b" href="https://www.amazon.com/dp/B0DJF4QM7Y">Read it on Amazon</a><a class="b line" href="https://www.audible.com/pd/Blind-Angel-Audiobook/B0FVZTZLCY">Listen on Audible</a></div></div>
</div></section>''',['book'])

page('films','Films by Olusola S. Adeaga','Watch Ela, The Prime Suspect, Digital Blades and Dirty Wool, and the trailer for Once Upon A Little Girl, gospel films by Olusola S. Adeaga. Screenings, licensing and broadcast enquiries welcome.','&family=Gloock','''
<section class="house"><div class="glow" style="background-image:url(/images/film-ela.jpg)"></div>
<div class="screen shut" id="screen"><div id="pic"><img src="/images/film-ela.jpg" alt="Poster for Ela"></div><div class="curtain"></div><div class="curtain r"></div></div>
<div class="w bill" aria-live="polite"><div><h1 id="title">Ela</h1><p id="desc">A gospel period film, written and directed by Olusola S. Adeaga.</p></div><div class="row"><button class="b" id="playf" type="button">Play the film</button><a class="b line" id="yt" href="https://youtu.be/z5b8JrcUbAw">Open on YouTube</a></div></div>
<div class="seats"></div></section>
<section class="now"><div class="w"><h2>Choose a film</h2><div class="tickets">
<button class="ticket" type="button" data-f="ela" aria-pressed="true"><img src="/images/film-ela.jpg" alt=""><span><b>Ela</b><small>Full film</small></span></button>
<button class="ticket" type="button" data-f="girl" aria-pressed="false"><img src="/images/film-once-upon-a-little-girl.jpg" alt=""><span><b>Once Upon A Little Girl</b><small>Trailer</small></span></button>
<button class="ticket" type="button" data-f="suspect" aria-pressed="false"><img src="/images/film-the-prime-suspect.jpg" alt=""><span><b>The Prime Suspect</b><small>Full film</small></span></button>
<button class="ticket" type="button" data-f="blades" aria-pressed="false"><img src="/images/film-digital-blades.jpg" alt=""><span><b>Digital Blades</b><small>Short film, 23 minutes</small></span></button>
<button class="ticket" type="button" data-f="wool" aria-pressed="false"><img src="/images/film-dirty-wool.jpg" alt=""><span><b>Dirty Wool</b><small>Short film, 28 minutes</small></span></button></div>
<div class="deal"><p>For screenings, licensing and broadcast, write to film@solaadeaga.com.</p><div class="row"><a class="b" href="https://www.youtube.com/@Solaadeaga">See the film channel</a><a class="b line" href="mailto:film@solaadeaga.com">Email about a film</a></div></div></div></section>
<section class="more-stories"><div class="w"><p class="k">Thank you for watching</p><h2>Help us tell more stories</h2><p>Many more stories are waiting to be told. Your support brings them to the screen.</p><a class="b" href="/give">Partner with us</a></div></section>''',['films'])

page('about','About Olusola S. Adeaga','Olusola S. Adeaga was born in Ibadan, trained for missions in Ghana and for film in Jos, and has preached for more than thirty years. He lives in Texas.','&family=Young+Serif','''
<section class="morning"><div class="sun"></div><div class="w me"><h1>Olusola S. Adeaga</h1>
<div><p class="first">I am a child of God first. Everything else on this page came after that.</p><p>I am also a husband, a father of three, a preacher, a writer and a filmmaker. I have been in ministry for more than thirty years, and I am still learning what it means to be a son.</p></div>
<img src="/images/olusola-portrait.jpg" alt="Olusola S. Adeaga smiling, seated in a carved gold armchair"></div></section>
<section class="call"><div class="w"><h2>How I was called</h2>
<p>In 1994 I was twenty years old, a student at the Mount Zion Institute of Christian Drama, at Camp Young in Ede, Osun State, Nigeria. Mike Bamiloye, the founder of Mount Zion Faith Ministries, was praying for us, and people were falling under the anointing.</p>
<p>It was strange to me. I braced myself and decided that nothing would make me fall.</p>
<p class="big">Before the man of God got to me, I was on the floor.</p>
<p>I found myself in another realm, and there I met the Lord. He told me what I had been called to do. That is how my spiritual eyes were opened.</p>
<p>I was called in that encounter, and I have been ministering ever since.</p></div></section>
<section class="story"><div class="w">
<article><h2>What I came through</h2><div><p>I was born into poverty, in a Muslim family, and everything was hard from the beginning. By grace I came to Christ. Then I had to fight spiritual battles before I was delivered from marine forces and an evil inheritance.</p><p>Those battles shaped my ministry. They took me into the deeper things of the Spirit, so that I could help others be delivered from the power of darkness.</p><p>Along the way, many people and many situations have discouraged me. I have stayed with the call.</p></div></article>
<article><h2>What I preach</h2><div><p>God still shows His power. He is restoring all things. And He is raising sons and daughters in every nation who know Him as Father and carry His nature.</p><p>I serve as an apostolic and prophetic teacher, and that is the message I keep returning to. Romans 8:19 says creation itself is waiting for the sons of God to be revealed. I want to help people stop waiting and grow up into who they are in Him.</p></div></article>
<article><h2>Where I have served</h2><div><p>Since that day at Camp Young I have ministered at crusades, spoken at seminars, preached in churches and conducted deliverance. Most of that work has been in churches all over Nigeria, and some of it in the United States.</p><p>Wherever I am invited, I come to do the same thing: preach Christ, teach the Word and pray for people to be set free.</p></div></article>
</div></section>
<section class="road"><div class="w"><h2>The road here</h2><ol>
<li><b>Ibadan</b><span>Where I was born, in Nigeria</span></li>
<li><b>Nsukka</b><span>Economics at the University of Nigeria</span></li>
<li><b>Ghana</b><span>Missions and discipleship with Youth With A Mission</span></li>
<li><b>Jos</b><span>Communication and digital video at Media Village</span></li>
<li><b>Texas</b><span>Where I live now, in the United States</span></li></ol>
<p>I studied Economics, trained for missions in Ghana and learned to make films in Jos. The call I received at Camp Young has stayed with me ever since, and each of these places gave me another way to carry it.</p></div></section>
<section class="story"><div class="w">
<article><h2>Why I tell stories</h2><div><p>Some people will never walk into a church, but they will watch a film or open a novel. I make my work for them too.</p><p>I trained in Christian drama at Mount Zion as well as in film. I have written and directed gospel films, including <a href="/films">Ela, The Prime Suspect and Digital Blades</a>, and I wrote the novel <a href="/book">Blind Angel</a>. I want these stories to do more than entertain. I want them to set people free.</p></div></article>
<article><h2>Life today</h2><div><p>I now live in Texas, in the United States, with my family, and I travel wherever I am invited to minister. I also lead <a href="https://www.horebdigitalnetwork.com">Horeb Digital Network</a>, a film, media and live production company named after the mountain of God.</p><p>I have completed a Master of Arts in Creative Technology at Southern Methodist University in Dallas. After all these years I still love to learn, because there are always new ways to carry an old message.</p></div></article>
</div></section>
<section class="more"><div class="w"><p>If I can serve your church or gathering, or pray with you, please write to me.</p><div class="row"><a class="b" href="/invite">Invite to minister</a><a class="b line" href="/prayer">Send a prayer request</a></div></div></section>''',['about'])

page('invite','Invite Olusola S. Adeaga to minister','Invite Olusola S. Adeaga to minister at your church, conference or gathering, in any nation.','&family=Bricolage+Grotesque:wght@800&family=Gelasio:wght@400','''
<div class="w desk"><form id="invite"><h1>Invite to minister</h1><p>If this message would serve your church or gathering, in any nation, you are welcome to write. Your letter takes shape as you fill this in.</p>
<div class="g"><label>Your name<input id="inv-name" required autocomplete="name"></label><label>Email<input id="inv-email" type="email" required autocomplete="email"></label><label>Church or organization<input id="inv-org" autocomplete="organization"></label><label>City and country<input id="inv-place"></label><label>Type of event<select id="inv-type"><option>Church service</option><option>Conference</option><option>Crusade or outreach</option><option>Leadership training</option><option>Retreat</option><option>Film screening</option><option>Other</option></select></label><label>Proposed dates<input id="inv-dates" placeholder="e.g. March 2027"></label></div>
<label>Tell us about the gathering<textarea id="inv-msg"></textarea></label><button class="b" type="submit">Continue in email</button><div class="note" id="inv-note" role="status"></div>
<p class="pr">Would you like prayer instead? <a href="/prayer">Send a prayer request</a></p></form>
<div class="letter" id="letter" aria-label="Your letter so far"></div></div>''',['invite'])

page('prayer','Send a prayer request','Send a prayer request to Olusola S. Adeaga. Every request is received with care and kept in confidence.','&family=Newsreader:wght@400','''
<section class="room"><div class="candle" aria-hidden="true"><div class="wax"></div><div class="wick"></div><div class="flame"></div></div>
<div class="w"><form id="prayer"><h1>How can we pray for you?</h1><p>Every request is received with care and kept in confidence.</p>
<label>Your request<textarea id="pr-msg" required></textarea></label><div class="g"><label>Your name (optional)<input id="pr-name" autocomplete="name"></label><label>Email (optional, for a reply)<input id="pr-email" type="email" autocomplete="email"></label></div>
<button class="b" type="submit">Continue in email</button><div class="note" id="pr-note" role="status"></div></form></div></section>''',['prayer'])

Z='https://enroll.zellepay.com/qr-codes?data=eyJuYW1lIjoiT0xVU09MQSBBREVBR0EiLCJhY3Rpb24iOiJwYXltZW50IiwidG9rZW4iOiJob3JlYmRpZ2l0YWwifQ=='
page('give','Give to the ministry of Olusola S. Adeaga','Partner with the ministry and films of Olusola S. Adeaga through PayPal, Zelle or a Naira bank transfer.','&family=Alfa+Slab+One',f'''
<section class="field"><canvas id="wheat" aria-hidden="true"></canvas><div class="w"><h1>Partner with the ministry</h1><p>Giving helps carry the gospel to the nations through preaching, teaching, books and films. Many more stories are waiting to be filmed, and your gift helps bring them to the screen.</p></div></section>
<section class="w ways">
<div class="way"><h2>PayPal</h2><p>Give from your PayPal account or a card, from anywhere in the world.</p><a class="b" href="https://www.paypal.com/paypalme/solaadeaga">Give with PayPal</a></div>
<div class="way zelle"><img src="/images/zelle-qr.png" width="780" height="780" alt="QR code for giving by Zelle to @horebdigital"><div><h2>Zelle</h2><p>From a US bank, scan this code in your bank’s app, or send to <b>@horebdigital</b>. The name shown should be Olusola Adeaga.</p><div class="row"><button class="b line copy" type="button" data-copy="@horebdigital">Copy @horebdigital</button></div><p class="small"><a href="{Z}">On your phone? Open the Zelle link</a></p></div></div>
<div class="way naira"><h2>From Nigeria</h2><p>Send a Naira transfer to this account.</p>
<dl><div><dt>Bank</dt><dd>Ecobank</dd></div><div><dt>Account name</dt><dd>Horeb Digital Network Ltd</dd></div><div><dt>Account number</dt><dd class="num">2962052544</dd></div></dl>
<button class="b line copy" type="button" data-copy="2962052544">Copy account number</button></div>
<p class="done" role="status" aria-live="polite"></p>
</section>''',['give'])
