/* Always start from the top on page refresh */

if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

window.addEventListener("load", () => {
    if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
        history.replaceState(null, "", location.pathname + location.search);
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
});

'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const projects=[['Tailoring Shop','THE STITCH ROOM','Made to fit your life.','Custom stitching and tailoring services','#aa8c8e','1558769132-cb1aea458c5e'],['Clothing Store','EVERYDAY GOODS','Comfort for every day.','Everyday clothing, images and prices','#87918e','1521572163474-6864f9cf17ab'],['Jewelry Store','GOLDLEAF','Beauty in the little things.','Jewelry collections and designs','#b294a5','1617038260897-41a1f14a8ca0'],['Interior Design','FORM & HOME','Spaces made for living.','Interior design services and showcase concept','#88859e','1600210492486-724fe5c67fb0'],['Portfolio Websites','INDEPENDENT','Ideas into experiences.','Personal branding and professional portfolios','#5e4b8a','']];
const photo=id=>`https://images.unsplash.com/photo-${id}?w=1000&q=85&fit=crop`;
function mock(p){return `<div class="mock"><header>${p[1]} <span>Home · Work · Contact</span></header><div class="mockbody"><strong>${p[2]}</strong>${p[5]?`<img loading="lazy" src="${photo(p[5])}" alt="Illustrative ${p[0]} visual">`:'<div style="background:radial-gradient(circle,#c9cbd6,#725ba4 30%,#211733 70%);min-height:130px"></div>'}</div></div>`}
const details=[
['A welcoming digital storefront for local tailors, showcasing craftsmanship and helping customers enquire about custom stitching.',['Stitching services','Design gallery','Measurement and appointment enquiries']],
['A clean catalogue for everyday clothing, making it easy to browse practical styles and enquire about availability.',['Product photos and prices','Clothing categories','Direct product enquiries']],
['An elegant showcase for local jewellery stores, highlighting collections and individual designs.',['Collection galleries','Product details','Availability enquiries']],
['A visual portfolio for interior design businesses, presenting their services and design concepts.',['Room and project galleries','Design services','Consultation enquiries']],
['A distinctive personal website for students, graduates, professionals and creators to present their work.',['Skills and projects','Resume and experience','Personal contact links']]
];
function info(i){return `<span class="concept-label">WEBSITE CONCEPT</span><strong>${projects[i][0]}</strong><span>${details[i][0]}</span><span class="concept-features">${details[i][1].join(' · ')}</span>`}
$('#projects').innerHTML=projects.map((p,i)=>`<article class="project"><div class="visual" style="background:${p[4]}">${mock(p)}<button class="concept-trigger" data-project="${i}" aria-label="View ${p[0]} concept">VIEW CONCEPT ↗</button><div class="concept-card" aria-hidden="true">${info(i)}</div></div><h3 class="reveal">${p[0]}</h3><p>${p[3]}</p></article>`).join('');
const dialog=$('#dialog');function show(html){$('#dialogbody').innerHTML=html;dialog.showModal()};$('#close').onclick=()=>dialog.close();
$$('[data-project]').forEach(el=>el.onclick=()=>{const i=+el.dataset.project,p=projects[i];show(`<h3>${p[0]}</h3>${mock(p)}<p>${details[i][0]}</p><ul>${details[i][1].map(f=>`<li>${f}</li>`).join('')}</ul><p class="muted">Illustrative concept, not a client project.</p><a class="cta" target="_blank" rel="noopener noreferrer" href="https://wa.me/918074876284?text=${encodeURIComponent('Hello AM Geeks, I would like to discuss a website for '+p[0]+'.')}">Discuss this concept ↗</a>`)});
const menu=$('.menu');menu.onclick=()=>{let open=$('#nav').classList.toggle('open');menu.setAttribute('aria-expanded',open)};$$('#nav a').forEach(a=>a.onclick=()=>{$('#nav').classList.remove('open');menu.setAttribute('aria-expanded','false')});
if(!reduced&&'IntersectionObserver'in window){document.body.classList.add('js');const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');obs.unobserve(e.target)}}),{threshold:.08});$$('.reveal,.visual').forEach(el=>obs.observe(el))}
addEventListener('scroll',()=>{$('.progress').style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%'},{passive:true});
if(!reduced&&matchMedia('(pointer:fine)').matches)$$('.cta,.visual').forEach(el=>{const target=el.querySelector('.mock')||el;el.addEventListener('pointermove',e=>{let r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;target.style.transform=target===el?`translate(${x*10}px,${y*8}px)`:`rotateY(${x*18}deg) rotateX(${-y*15}deg) scale(1.04)`});el.addEventListener('pointerleave',()=>target.style.transform='')});
// Real-time projected metallic ribbon sculpture, no external libraries.
const canvas=$('#art'),ctx=canvas.getContext('2d'),hero=$('.hero');let mx=0,my=0,sx=0,sy=0,visible=true;
hero.addEventListener('pointermove',e=>{let r=hero.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5});hero.addEventListener('pointerleave',()=>{mx=my=0});if('IntersectionObserver'in window)new IntersectionObserver(e=>visible=e[0].isIntersecting).observe(hero);
function draw(ms){if(ctx&&visible){let w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,1.5);if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}ctx.setTransform(d,0,0,d,0,0);ctx.clearRect(0,0,w,h);sx+=(mx-sx)*.05;sy+=(my-sy)*.05;let t=reduced?0:ms*.00025+sx+scrollY*.0003,scale=Math.min(w*.28,h*.38),cx=w*(w<700?.59:.73),cy=h*.48;let segments=[];for(let i=0;i<220;i++){let u=i/220*Math.PI*2,r=1+.37*Math.cos(3*u),x=r*Math.cos(2*u),y=r*Math.sin(2*u),z=.55*Math.sin(3*u),X=x*Math.cos(t)+z*Math.sin(t),Z=z*Math.cos(t)-x*Math.sin(t),Y=y*Math.cos(.35+sy)-Z*Math.sin(.35+sy);let f=4/(4-Z);segments.push({x:cx+X*scale*f,y:cy+Y*scale*f,z:Z,r:scale*.23*f})}segments.sort((a,b)=>a.z-b.z);for(const p of segments){let g=ctx.createRadialGradient(p.x-p.r*.38,p.y-p.r*.5,0,p.x,p.y,p.r);g.addColorStop(0,'#fffaff');g.addColorStop(.2,'#c9cbd6');g.addColorStop(.42,'#79668f');g.addColorStop(.63,'#292039');g.addColorStop(.83,'#b59afa');g.addColorStop(1,'#241a35');ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()}}if(!reduced)requestAnimationFrame(draw)}requestAnimationFrame(draw);if(reduced)addEventListener('resize',()=>draw(0));
