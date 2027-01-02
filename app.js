const select=q=>document.querySelector(q);
const projects = [
  {
    "name": "Tawakkul Boutique",
    "key": "shopping-bag",
    "text": "I built an interactive storefront where shoppers choose from six velvet prayer mat colours and preview their name in gold lettering in English or Arabic.",
    "url": "https://github.com/sunilp2109/Tawakkul-Boutique",
    "demo": "https://tawakkulboutique.vercel.app/",
    "image": "tawakkul-960.webp",
    "widths": [480, 960, 1440, 1800],
    "alt": "Tawakkul Boutique storefront featuring a maroon velvet prayer mat with gold Arabic lettering"
  },
  {
    "name": "AgentShield",
    "key": "shield-check",
    "text": "A firewall for AI agents. It checks tool requests before they run and decides whether to allow them, block them or ask a person for approval.",
    "url": "https://github.com/sunilp2109/AgentShield",
    "image": "agentshield-dashboard.png",
    "alt": "AgentShield dashboard showing protection status, threat metrics and recent security activity"
  },
  {
    "name": "SecureDrop",
    "key": "file-lock",
    "text": "Share a file without creating an account. The browser encrypts it before upload, and the recipient gets a temporary link by email.",
    "url": "https://github.com/sunilp2109/SecureDrop",
    "image": "securedrop.png",
    "alt": "SecureDrop file-sharing page showing the send button and temporary access options"
  },
  {
    "name": "ThinkLitmus",
    "key": "chart-no-axes-combined",
    "text": "A prototype for private wealth planning that connects financial decisions with long-term life goals.",
    "url": "https://github.com/sunilp2109/ThinkLitmus",
    "demo": "https://thinklitmus-demo.netlify.app/",
    "image": "thinklitmus-live.png",
    "alt": "Think Litmus demo showing the financial goal planner and manager meetings"
  },
  {
    "name": "CampusERP",
    "key": "graduation-cap",
    "text": "I designed seven college dashboards in Figma. A shared design system keeps library, exam and academic workflows consistent across roles.",
    "image": "campuserp-cover.png",
    "alt": "CampusERP academic management design with a laptop mockup and six academic feature icons"
  },
  {
    "name": "QR Canteen",
    "key": "qr-code",
    "text": "Our team built a Flutter and Firebase app for our college canteen. Staff can scan a QR order or select items, calculate totals and print receipts.",
    "image": "qr-canteen-billing.jpg",
    "alt": "Canteen billing app on a phone beside a portable receipt printer"
  }
];
const all = q => [...document.querySelectorAll(q)];
const root=document.documentElement, still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hero=select('#home'), intro=select('.intro'), tiles=all('.orbit>div');
let turn=innerWidth<640?14:0, scroll=scrollY, previous=performance.now(), frame;
function draw(now){
  const dt=Math.min(Math.max(now-previous,0),64);
  previous=now;
  if(!still){
    scroll+=(scrollY-scroll)*(1-Math.pow(.88,dt/16.7));
    turn+=dt*.0035;
  }
  const width=hero.clientWidth, mobile=width<=760;
  const x=width/2, y=intro.offsetTop+intro.offsetHeight/2;
  const a=tiles[0].offsetWidth/2, b=tiles[0].offsetHeight/2;
  const rx=mobile?Math.max(230,width*.77):Math.min(600,Math.max(400,width*.45));
  const ry=mobile?y-Math.max(86+b,intro.offsetTop*.55):Math.max(220,Math.min(rx,y-62));
  tiles.forEach((tile,i)=>{
    const angle=(turn+(still?0:scroll*.16)+360*i/tiles.length+540)%360-180;
    const rad=angle*Math.PI/180;
    const left=x-a+rx*Math.sin(rad), top=y-b-ry*Math.cos(rad);
    if(mobile && (left < -3*a || left > width+a || !a)){
      tile.style.visibility='hidden';
      return;
    }
    tile.style.transform=`translate3d(${left}px,${top}px,0) rotate(${angle*.28}deg)`;
    tile.style.opacity=Math.min(1,Math.max(0,(150-Math.abs(angle))/35));
    tile.style.visibility=Math.abs(angle)>149?'hidden':'visible';
  });
  if(!still) frame=requestAnimationFrame(draw);
}
new IntersectionObserver(([entry])=>{
  cancelAnimationFrame(frame);
  if(entry.isIntersecting) draw(performance.now());
}).observe(hero);
if(still) addEventListener('resize',()=>draw(0));
const portrait=select('figure img');
const phoneLayout=matchMedia('(max-width:760px)');
let lastScroll=0;
function position(){
  const top=Math.max(0,scrollY);
  if(!phoneLayout.matches || top<100 || top+innerHeight>=root.scrollHeight-8){
    root.classList.remove('reading');
    lastScroll=top;
  }else if(Math.abs(top-lastScroll)>14){
    root.classList.toggle('reading',top>lastScroll);
    lastScroll=top;
  }
  root.classList.toggle('tight',scrollY>120);
  const current=all('nav a').filter(a=>select(a.hash).getBoundingClientRect().top<innerHeight*.38).pop()||select('nav a');
  if(!current.hasAttribute('aria-current')){
    select('nav [aria-current]')?.removeAttribute('aria-current');
    current.setAttribute('aria-current','location');
  }
  if(!still){
    const box=portrait.parentElement.getBoundingClientRect();
    portrait.style.setProperty('--shift',Math.max(-35,Math.min(0,22*((box.y+box.height/2)/innerHeight-.5)-16))+'px');
  }
}
function size(){root.style.setProperty('--compact',select('nav').offsetWidth+120+'px')}
addEventListener('scroll',position,{passive:true});
addEventListener('resize',()=>{size();position()});
position();size();
document.fonts.ready.then(()=>{size();if(still) draw(0)});
all('.theme').forEach(btn=>btn.onclick=e=>{
  const rect=btn.getBoundingClientRect();
  root.style.setProperty('--point',(e.detail?e.clientX:rect.x+22)+'px '+(e.detail?e.clientY:rect.y+21)+'px');
  const toggle=()=>{const dark=root.classList.toggle('dark');try{localStorage.theme=dark?'dark':'light'}catch{}};
  if(still||!document.startViewTransition) toggle();else document.startViewTransition(toggle);
});
const reveal=new IntersectionObserver(entries=>{
  entries.filter(e=>e.isIntersecting).forEach(({target},i)=>{
    target.style.setProperty('--delay',i*90+'ms');
    target.classList.add('in');reveal.unobserve(target);
  });
},{threshold:.06});
all('#about>*,section small,h2,.row,#tabs,#project,.folders>div,.board,#contact .btn,footer').forEach(el=>{
  if(!el.matches('.board')) el.classList.add('reveal');
  reveal.observe(el);
});
const hover=matchMedia('(hover:hover)').matches;
projects.forEach(({name,key,text,url,demo,image,widths,alt},i)=>{
  const btn=document.createElement('button');
  const img = 'media/'+image;
  const responsive = widths ? `sizes="(max-width: 760px) calc(100vw - 70px), (max-width: 1064px) calc(100vw - 122px), 942px" srcset="${widths.map(w => 'media/tawakkul-'+w+'.webp '+w+'w').join(', ')}" width="1800" height="1013"` : '';
  btn.innerHTML=`<img src="media/${key}.svg" alt=""><span>${name}</span>`;
  btn.setAttribute('aria-label',name);
  const choose=()=>{
    if(btn.getAttribute('aria-pressed')==='true')return;
    all('#tabs button').forEach(tab=>tab.setAttribute('aria-pressed',tab===btn));
    const box=select('#project');
    box.innerHTML=`<div><h3>${name}</h3><p>${text}</p><div class="project-links">${demo ? `<a class="outbound" href="${demo}" target="_blank" rel="noopener">Live demo</a>` : ""}<a href="${url||'mailto:sunilp21092005@gmail.com?subject='+encodeURIComponent(name)}">${url?'GitHub':'Ask me'} →</a></div></div><img loading="lazy" decoding="async" ${responsive} src="${img}" alt="${alt}">`;
    if (key === 'qr-code') {
      const link = box.querySelector('.project-links a');
      link.href = 'https://www.linkedin.com/feed/update/urn:li:activity:7421897171916103681/';
      link.textContent = 'Team post';
      link.classList.add('outbound');
      link.target = '_blank';
      link.rel = 'noopener';
    }
    if(!still) box.firstChild.nextSibling.animate([{opacity:.3,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:360});
  };
  btn.onclick=choose;
  if(hover)btn.onmouseenter=choose;
  btn.onkeydown=e=>{
    if(['ArrowRight','ArrowLeft'].includes(e.key)){
      const next=all('#tabs button')[(i+(e.key==='ArrowRight'?1:-1)+projects.length)%projects.length];
      next.focus();next.click();
    }
  };
  select('#tabs').append(btn);
});
select('#tabs button').click();
const folders=new IntersectionObserver(entries=>entries.forEach(entry=>entry.target.classList.toggle('open',entry.isIntersecting)),{rootMargin:'-25% 0px'});
all('.folder').forEach(f=>{
  if(!hover)folders.observe(f);
  if(f.hash) f.onclick=()=>select(f.hash).open=true;
});
