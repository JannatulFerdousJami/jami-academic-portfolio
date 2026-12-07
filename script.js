'use strict';
// Add confirmed assets and contact details here when ready.
const config = {"video": "", "cv": "", "email": "jannatul.ferdous.jami05@gmail.com", "profiles": [{"label": "LinkedIn", "url": "https://www.linkedin.com/in/jannatul-ferdous-jami-8055692a6"}, {"label": "Google Scholar", "url": "https://scholar.google.com/citations?user=IRfAdLgAAAAJ"}, {"label": "ResearchGate", "url": "https://www.researchgate.net/profile/Most-Jannatul-Jami"}, {"label": "ORCID", "url": "https://orcid.org/0009-0003-2575-1580"}, {"label": "GitHub", "url": "https://github.com/JannatulFerdousJami"}], "gallery": [{"src": "assets/gallery/cars-lab.jpeg", "caption": "CARS laboratory, University of Dhaka"}, {"src": "assets/gallery/chrf-lab.jpeg", "caption": "CHRF laboratory training"}]};
const $ = id => document.getElementById(id);
const menu=$('menu'), nav=$('nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰';nav.querySelectorAll('details').forEach(d=>d.open=false);}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰';});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
nav.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)nav.querySelectorAll('details').forEach(other=>{if(other!==d)other.open=false;});}));
document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
window.addEventListener('resize',()=>{if(innerWidth>1100)closeMenu();});
const theme=$('theme');function setTheme(dark){document.documentElement.dataset.theme=dark?'dark':'light';theme.setAttribute('aria-pressed',String(dark));theme.textContent=dark?'☀':'◐';}
let saved;try{saved=localStorage.getItem('jami-theme');}catch{}setTheme(saved==='dark');theme.addEventListener('click',()=>{const dark=document.documentElement.dataset.theme!=='dark';setTheme(dark);try{localStorage.setItem('jami-theme',dark?'dark':'light');}catch{}});
const topButton=$('top');function updateTop(){topButton.hidden=scrollY<300;}window.addEventListener('scroll',updateTop,{passive:true});updateTop();topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
$('year').textContent=new Date().getFullYear();
const portrait=document.querySelector('.portrait img');function missingPhoto(){portrait.hidden=true;portrait.style.display='none';portrait.nextElementSibling.hidden=false;}portrait.addEventListener('error',missingPhoto);if(portrait.complete&&!portrait.naturalWidth)missingPhoto();
function link(label,url){const a=document.createElement('a');a.textContent=label;a.href=url;return a;}
if(config.video){const v=document.createElement('video');v.src=config.video;v.controls=true;v.preload='metadata';$('video-slot').replaceChildren(v);}
if(config.cv){const a=link('Download Academic CV (PDF)',config.cv);a.download='';$('cv-slot').replaceChildren(a);}
if(config.email||config.profiles.length){const slot=$('contact-slot');slot.replaceChildren();if(config.email)slot.append(link(config.email,'mailto:'+config.email));config.profiles.forEach(p=>{const row=document.createElement('p');const a=link(p.label,p.url);a.target='_blank';a.rel='noopener noreferrer';row.append(a);slot.append(row);});}
const dialog=$('lightbox');$('close-gallery').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
if(config.gallery.length){const grid=$('gallery-grid');grid.replaceChildren();config.gallery.forEach(item=>{const b=document.createElement('button');b.className='gallery-button';const img=document.createElement('img');img.src=item.src;img.alt=item.caption;img.loading='lazy';const caption=document.createElement('span');caption.textContent=item.caption;b.append(img,caption);b.addEventListener('click',()=>{dialog.querySelector('img').src=item.src;dialog.querySelector('img').alt=item.caption;dialog.querySelector('p').textContent=item.caption;dialog.showModal();});grid.append(b);});}
