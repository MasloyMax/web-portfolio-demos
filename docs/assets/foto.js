'use strict';
const cards=[...document.querySelectorAll('.photos figure')], filters=[...document.querySelectorAll('[data-filter]')], viewer=document.querySelector('#viewer');
const big=document.querySelector('#big'), caption=document.querySelector('#caption'), prev=document.querySelector('#prev'), next=document.querySelector('#next');
let shown=cards,index=0,trigger=null;
for(const button of filters) button.addEventListener('click',()=>{
  const selected=button.dataset.filter;
  filters.forEach(x=>x.setAttribute('aria-pressed',String(x===button)));
  cards.forEach(card=>card.hidden=selected!=='all'&&card.dataset.category!==selected);
  shown=cards.filter(card=>!card.hidden);
  document.querySelector('#gallery-status').textContent='Снимков в подборке: '+shown.length;
});
function show(){const card=shown[index], img=card.querySelector('img');big.src=img.src;big.alt=img.alt;caption.textContent=card.querySelector('figcaption').firstChild.textContent.trim()+' · '+(index+1)+' из '+shown.length;prev.disabled=next.disabled=shown.length<2;}
function move(delta){if(shown.length<2)return;index=(index+delta+shown.length)%shown.length;show();}
cards.forEach(card=>card.querySelector('button').addEventListener('click',e=>{trigger=e.currentTarget;index=shown.indexOf(card);show();viewer.showModal();viewer.querySelector('.close').focus();}));
prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
viewer.querySelector('.close').addEventListener('click',()=>viewer.close());
viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close();});
viewer.addEventListener('close',()=>trigger?.focus());
viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1);}});
