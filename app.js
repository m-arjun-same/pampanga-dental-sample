(function(){
"use strict";
var loader=document.getElementById('loader');
function killLoader(){if(!loader)return;loader.style.transition='transform .9s cubic-bezier(.76,0,.24,1)';loader.style.transform='translateY(-101%)';setTimeout(function(){loader.remove()},1000);}
window.addEventListener('load',function(){setTimeout(killLoader,650);});
setTimeout(killLoader,2600);
var header=document.querySelector('header');
function onScroll(){if(header)header.classList.toggle('solid',window.scrollY>window.innerHeight*.72);}
window.addEventListener('scroll',onScroll,{passive:true});onScroll();
var menu=document.getElementById('menu');
var openBtn=document.getElementById('menuBtn'),closeBtn=document.getElementById('menuClose');
if(openBtn)openBtn.addEventListener('click',function(){menu.classList.add('open');});
if(closeBtn)closeBtn.addEventListener('click',function(){menu.classList.remove('open');});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu)menu.classList.remove('open');});
/* chips */
document.querySelectorAll('.chip').forEach(function(c){c.addEventListener('click',function(){c.classList.toggle('on');});});
/* inquire -> Messenger, honest */
var form=document.getElementById('inqForm');
if(form){form.addEventListener('submit',function(e){e.preventDefault();
 var name=(document.getElementById('fName')||{}).value||'';
 var treat=(document.getElementById('fTreat')||{}).value||'';
 var msg=(document.getElementById('fMsg')||{}).value||'';
 var chips=[].map.call(document.querySelectorAll('.chip.on'),function(c){return c.textContent.trim();}).join(', ');
 var text='Hello Pampanga Dental Clinic, I am '+name+'. I would like to ask about: '+treat+(chips?(' ('+chips+')'):'')+'. '+msg;
 var note=document.getElementById('formNote');
 if(note)note.textContent='Opening Messenger — your message is ready to paste there: “'+text+'”';
 if(navigator.clipboard)navigator.clipboard.writeText(text).catch(function(){});
 window.open('https://m.me/PampangaDentalClinic','_blank');
});}
/* testimonial slider */
var slides=document.querySelectorAll('.kind blockquote');
if(slides.length){
 var data=[].map.call(slides,function(b){return{q:b.textContent,who:b.getAttribute('data-who')};});
 var box=slides[0],who=document.querySelector('.kind .who'),count=document.querySelector('.kind .count'),i=0;
 function show(n){i=(n+data.length)%data.length;box.style.opacity=0;setTimeout(function(){box.textContent=data[i].q;if(who)who.textContent=data[i].who;if(count)count.textContent=('0'+(i+1)).slice(-2)+' / '+('0'+data.length).slice(-2);box.style.transition='opacity .5s';box.style.opacity=1;},220);}
 var prev=document.getElementById('kPrev'),next=document.getElementById('kNext');
 if(prev)prev.addEventListener('click',function(){show(i-1);});
 if(next)next.addEventListener('click',function(){show(i+1);});
}
/* drag strip */
var drag=document.querySelector('.drag');
if(drag){var down=false,sx=0,sl=0;var wrap=drag.parentElement;wrap.style.overflowX='auto';wrap.style.scrollbarWidth='none';
 drag.addEventListener('pointerdown',function(e){down=true;sx=e.clientX;sl=wrap.scrollLeft;drag.setPointerCapture(e.pointerId);});
 drag.addEventListener('pointermove',function(e){if(down)wrap.scrollLeft=sl-(e.clientX-sx);});
 ['pointerup','pointercancel'].forEach(function(ev){drag.addEventListener(ev,function(){down=false;});});
 var bar=document.querySelector('.progress i');
 wrap.addEventListener('scroll',function(){var max=wrap.scrollWidth-wrap.clientWidth;if(bar&&max>0)bar.style.width=(12+88*(wrap.scrollLeft/max))+'%';},{passive:true});
}
/* cursor */
var cur=document.getElementById('cursor');
if(cur&&window.matchMedia('(hover:hover)').matches){
 document.addEventListener('mousemove',function(e){cur.style.left=e.clientX+'px';cur.style.top=e.clientY+'px';});
 document.querySelectorAll('[data-view]').forEach(function(el){
  el.addEventListener('mouseenter',function(){cur.classList.add('view');cur.textContent='VIEW';});
  el.addEventListener('mouseleave',function(){cur.classList.remove('view');cur.textContent='';});
 });
}else if(cur){cur.remove();}
/* motion */
var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduced||typeof gsap==='undefined'){document.body.classList.add('no-anim');return;}
gsap.registerPlugin(ScrollTrigger);
if(typeof Lenis!=='undefined'){
 var lenis=new Lenis({lerp:.09,smoothWheel:true});
 lenis.on('scroll',ScrollTrigger.update);
 gsap.ticker.add(function(t){lenis.raf(t*1000);});
 gsap.ticker.lagSmoothing(0);
}
gsap.utils.toArray('.reveal').forEach(function(el){
 gsap.to(el,{opacity:1,y:0,duration:.95,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 88%'}});
});
gsap.utils.toArray('.panel,.archcard').forEach(function(el){
 gsap.fromTo(el,{clipPath:'inset(12% 6% 0 6% round 999px 999px 0 0)'},{clipPath:'inset(0% 0% 0 0 round 999px 999px 0 0)',duration:1.1,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 90%'}});
});
var pin=document.querySelector('.pinarch');
if(pin){
 gsap.to(pin,{width:'100vw',height:'100svh',borderRadius:'0px',ease:'none',
  scrollTrigger:{trigger:'.pinscene',start:'top top',end:'+=110%',scrub:true,pin:true}});
}
var heroArch=document.querySelector('.hero .archbg');
if(heroArch){gsap.to(heroArch,{yPercent:14,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});}

/* v2: video IO, curtain transitions, parallax, word scrub, counters */
var vids=document.querySelectorAll('video');
if('IntersectionObserver' in window){var vio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.play().catch(function(){});}else{e.target.pause();}});},{threshold:.12});vids.forEach(function(v){vio.observe(v);});}
var curtain=document.getElementById('curtain');
if(curtain&&!reduced){curtain.textContent='smile';
 document.querySelectorAll('a[href$=".html"]').forEach(function(a){a.addEventListener('click',function(e){
  if(e.metaKey||e.ctrlKey||a.target==='_blank')return;e.preventDefault();var href=a.getAttribute('href');
  if(typeof gsap!=='undefined'){gsap.to(curtain,{yPercent:0,duration:.65,ease:'power4.inOut',onComplete:function(){location.href=href;}});}
  else location.href=href;});});
 if(typeof gsap!=='undefined')gsap.set(curtain,{yPercent:101});
}
window.__motion={gsap:typeof gsap!=='undefined',scrollTrigger:typeof ScrollTrigger!=='undefined',lenis:typeof Lenis!=='undefined',videos:vids.length};
if(!reduced&&typeof gsap!=='undefined'){
 gsap.utils.toArray('.mediap .mfill,.mediaband img,.ig .tile img').forEach(function(el){
  gsap.fromTo(el,{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:true}});});
 gsap.utils.toArray('h1,h2').forEach(function(el){
  gsap.fromTo(el,{y:56,opacity:0,clipPath:'inset(0 0 100% 0)'},{y:0,opacity:1,clipPath:'inset(0 0 -12% 0)',duration:1.15,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 92%'}});});
 var ws=document.querySelector('.wordscrub');
 if(ws){ws.innerHTML=ws.textContent.trim().split(/\s+/).map(function(w){return '<span class="w">'+w+'</span>';}).join(' ');
  gsap.to(ws.querySelectorAll('.w'),{opacity:1,stagger:.06,ease:'none',scrollTrigger:{trigger:ws,start:'top 82%',end:'top 34%',scrub:true}});}
 gsap.utils.toArray('.stats b').forEach(function(el){var raw=el.textContent,num=parseFloat(raw.replace(/[^0-9.]/g,''));if(!num)return;
  var obj={v:0};gsap.to(obj,{v:num,duration:1.6,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 90%'},onUpdate:function(){
   el.textContent=(num>=1000?Math.round(obj.v).toLocaleString():Math.round(obj.v))+(raw.indexOf('+')>-1?'+':'');}});});
}
})();
