"""Builds the pages of solaadeaga.com. Run from the repo root: python3 tools/build.py
The header, menu and footer live here once; each page has its own body, css/<page>.css and js/<page>.js."""
import os
NAV=[('book','Book'),('films','Films'),('games','Games'),('about','About'),('invite','Invite'),('prayer','Prayer'),('give','Give')]
F='https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,100..900&family=Instrument+Sans:wght@400..700'
DOOR='https://fonts.googleapis.com/css2?family=Sofia+Sans+Extra+Condensed:wght@900&family=Gloock&family=Bowlby+One&family=Young+Serif&family=Bricolage+Grotesque:wght@800&family=Newsreader:wght@500&family=Alfa+Slab+One&text=BokFilmsGaeAbutInvtPryi&display=swap'
def page(slug,title,desc,font,body,js,extra='',head=''):
    nav=''.join(f'<a href="/{s}"{" aria-current=\"page\"" if s==slug else ""}>{n}</a>' for s,n in NAV)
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
<header><div class="w"><b><a href="/">Olusola S. Adeaga</a></b><button id="menu" type="button" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Main">{nav}</nav></div></header>
<main id="main">
{body.strip()}
</main>
<footer><div class="w"><p>Invitations and prayer: <a href="mailto:pastor@solaadeaga.com">pastor@solaadeaga.com</a></p><p>Films: <a href="mailto:film@solaadeaga.com">film@solaadeaga.com</a></p><div class="soc"><a href="https://www.facebook.com/olusolaadeaga/">Facebook</a><a href="https://www.instagram.com/olusolaadeaga/">Instagram</a><a href="https://x.com/Solaadeaga">X</a></div><p class="end">© <span id="yr"></span> Olusola S. Adeaga</p></div></footer>
<script src="/js/base.js"></script>
{''.join(f'<script src="/js/{j}.js"></script>' for j in js)}
</body></html>
'''
    p=os.path.join(slug,'index.html') if slug else 'index.html'
    if slug: os.makedirs(slug,exist_ok=True)
    open(p,'w').write(h)

L=''.join(f'<span class="l" aria-hidden="true">{x}</span>' for x in ['Creation is','waiting for','the sons','of God.'])
DOORS=[('book','Book','Blind Angel, a novel to read or hear'),('films','Films','Two gospel films, on screen now'),('games','Games','Play one here, on the table'),('about','About','Who he is and what he teaches'),('invite','Invite','Ask him to come and minister'),('prayer','Prayer','Send a request in confidence'),('give','Give','Partner with the ministry')]
# links shared before the site had separate pages still land in the right place
OLD="const o={'#give':'/give','#contact':'/invite','#preach':'/about','#write':'/book','#film':'/films','#build':'/games','#about':'/about','#invite':'/invite','#invite-prayer':'/invite','#prayer':'/prayer'}[location.hash];if(o)location.replace(o);"
page('','Olusola S. Adeaga','The ministry of Olusola S. Adeaga: preaching, books, gospel films and games on the power of God, the restoration of all things and the sons of God.','',f'''
<section id="top"><canvas id="sea" aria-hidden="true"></canvas><div class="w">
<h1 aria-label="Creation is waiting for the sons of God.">{L}</h1>
<p>Romans 8:19 is the heart of this ministry. Olusola S. Adeaga shares it through preaching, books, films and games.</p>
<div class="row"><a class="b" href="/invite">Invite to minister</a><button class="b line" id="hold" type="button">Calm the sea</button></div>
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

page('films','Films by Olusola S. Adeaga','Watch Ela and the trailer for Once Upon A Little Girl, gospel films by Olusola S. Adeaga. Screenings, licensing and broadcast enquiries welcome.','&family=Gloock','''
<section class="house"><div class="glow" style="background-image:url(/images/film-ela.jpg)"></div>
<div class="screen shut" id="screen"><div id="pic"><img src="/images/film-ela.jpg" alt="Poster for Ela"></div><div class="curtain"></div><div class="curtain r"></div></div>
<div class="w bill" aria-live="polite"><div><h1 id="title">Ela</h1><p id="desc">A gospel period film, written and directed by Olusola S. Adeaga.</p></div><div class="row"><button class="b" id="playf" type="button">Play the film</button><a class="b line" id="yt" href="https://youtu.be/z5b8JrcUbAw">Open on YouTube</a></div></div>
<div class="seats"></div></section>
<section class="now"><div class="w"><h2>Choose a film</h2><div class="tickets">
<button class="ticket" type="button" data-f="ela" aria-pressed="true"><img src="/images/film-ela.jpg" alt=""><span><b>Ela</b><small>Full film</small></span></button>
<button class="ticket" type="button" data-f="girl" aria-pressed="false"><img src="/images/film-once-upon-a-little-girl.jpg" alt=""><span><b>Once Upon A Little Girl</b><small>Trailer</small></span></button></div>
<div class="deal"><p>For screenings, licensing and broadcast, write to film@solaadeaga.com.</p><a class="b line" href="mailto:film@solaadeaga.com">Email about a film</a></div></div></section>''',['films'])

page('games','Games and tools by Olusola S. Adeaga','Play Sholly Pinball in the browser, step onto the water in Ascension: The Sonship, and see Sholly PDF and Sholly Live.','&family=Bowlby+One','''
<section class="table" id="table"><h1>Games<br>and tools</h1><div class="score"><small>Score</small><span id="pts">0</span></div>
<a class="bump" href="#pinball" data-p="100" style="--c:var(--red);--d:clamp(118px,15vw,220px);left:62%;top:36%">Sholly<br>Pinball</a>
<a class="bump" href="#ascension" data-p="50" style="--c:var(--blue);--d:clamp(126px,17vw,250px);left:33%;top:60%">Ascension</a>
<a class="bump" href="#pdf" data-p="25" style="--c:var(--mag);--d:clamp(92px,11vw,160px);left:84%;top:52%">Sholly<br>PDF</a>
<a class="bump" href="#live" data-p="25" style="--c:#24102f;--d:clamp(92px,11vw,160px);left:64%;top:77%">Sholly<br>Live</a>
<canvas id="ball" aria-hidden="true"></canvas><p class="how">Press the table to shoot the ball. Press a bumper to open it.</p></section>
<section class="band" id="pinball"><div class="w pin"><div class="cab" id="cab"><button type="button" id="play" aria-label="Play Sholly Pinball here"><span class="b">Play here</span></button></div><div><h2>Sholly Pinball</h2><p>A simple one-ball table to enjoy here on the page. Hold the launch button, let go, and light all ten numbers.</p></div></div></section>
<section class="asc band" id="ascension"><div class="w"><div><h2>Ascension: The Sonship</h2><p>A discipleship game that puts you in Peter’s place on the water. A webcam reads your body and a microphone hears your voice, so you answer with your whole body.</p><p>Level 2, The Test of Faith, runs on Windows and in phone VR. Level 1 is in production in Unreal Engine.</p><a class="b" href="https://github.com/shollyp007/Ascension-Game/tree/main/Level2-Unity-VR">Get level 2 on GitHub</a></div>
<dl><div><dt>Walk in place</dt><dd>You cross the water toward the light</dd></div><div><dt>Raise both arms</dt><dd>The shield of faith blocks the dragon’s fire</dd></div><div><dt>Breathe out slowly</dt><dd>The storm calms</dd></div><div><dt>Say “Lord, save me!”</dt><dd>You are lifted when you sink</dd></div><div><dt>Fold your hands</dt><dd>Prayer opens the first step</dd></div></dl></div></section>
<section class="apps"><article id="pdf"><img src="/images/sholly-pdf.png" alt=""><h2>Sholly PDF</h2><p>A PDF editor for Mac, Windows and Linux.</p><a href="https://github.com/shollyp007/sholly-pdf">See Sholly PDF on GitHub</a></article>
<article id="live"><h2>Sholly Live</h2><p>In development: a live production studio for church services and events, with switching, titles, scripture and streaming in one app.</p><a href="https://www.horebdigitalnetwork.com">See live production at Horeb Digital Network</a></article></section>''',['games'])

def truth(h,p,q,c,o=''): return f'<details name="t"{o}><summary>{h}</summary><div><p>{p}</p><blockquote>“{q}”<cite>{c} (KJV)</cite></blockquote></div></details>'
page('about','About Olusola S. Adeaga','Olusola S. Adeaga is a preacher and an apostolic and prophetic teacher in Texas, in ministry for more than thirty years.','&family=Young+Serif','''
<section class="morning"><div class="sun"></div><div class="w me"><h1>Olusola S. Adeaga</h1>
<div><p>Olusola S. Adeaga is a preacher and an apostolic and prophetic teacher. He lives in Texas and has been in ministry for more than thirty years.</p><p>He also writes, makes gospel films and builds games and software, so that the message can reach people who may never hear a sermon.</p></div>
<img src="/images/olusola-edit-suite.jpg" alt="Olusola S. Adeaga at his desk in front of two monitors showing a film edit"></div></section>
<section class="truths"><div class="w"><h2>Three truths he teaches from Scripture</h2>'''+
truth('The manifestation of the power of God','The gospel is not words alone. God confirms His word with signs, healing and deliverance, and believers are called to walk in that same demonstration of the Spirit.','My speech and my preaching was not with enticing words of man’s wisdom, but in demonstration of the Spirit and of power.','1 Corinthians 2:4',' open')+
truth('The restoration of all things','What was lost in the fall, God is restoring: in individuals, families, the church and the nations, as heaven’s purposes are brought to fullness on the earth.','The times of restitution of all things, which God hath spoken by the mouth of all his holy prophets since the world began.','Acts 3:21')+
truth('The global sons of Yahweh','God is raising mature sons and daughters in every nation: people who know their Father, carry His nature and stand as agents of restoration in their generation.','For the earnest expectation of the creature waiteth for the manifestation of the sons of God.','Romans 8:19')+
'''</div></section>
<section class="more"><div class="w"><p>His company, <a href="https://www.horebdigitalnetwork.com">Horeb Digital Network</a>, handles film, media and live production.</p><a class="b" href="/invite">Invite to minister</a></div></section>''',['about'])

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
page('give','Give to the ministry of Olusola S. Adeaga','Partner with the ministry of Olusola S. Adeaga through PayPal or Zelle.','&family=Alfa+Slab+One',f'''
<section class="field"><canvas id="wheat" aria-hidden="true"></canvas><div class="w"><h1>Partner with the ministry</h1><p>Giving helps carry the gospel to the nations through preaching, teaching, books, films and games.</p></div></section>
<section class="w ways"><div><h2>PayPal</h2><p>Give from your PayPal account.</p><a class="b" href="https://www.paypal.com/paypalme/solaadeaga">Give with PayPal</a></div>
<div class="zelle"><img src="/images/zelle-qr.png" width="780" height="780" alt="QR code for giving by Zelle to @horebdigital"><div><h2>Zelle</h2><p>Scan this code in your bank’s app, or send to <b>@horebdigital</b>. The name shown should be Olusola Adeaga.</p><p><a href="{Z}">On your phone? Open the Zelle link</a></p></div></div></section>''',['give'])
