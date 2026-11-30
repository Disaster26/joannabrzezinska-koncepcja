(function(){
var d=document,top=d.getElementById('top'),menu=d.getElementById('menu'),bg=d.querySelector('.burger'),pasek=d.getElementById('pasek'),hero=d.querySelector('.hero'),kontakt=d.getElementById('kontakt'),kontaktWidoczny=false;
var rok=d.getElementById('rok');if(rok)rok.textContent=new Date().getFullYear();
function prog(){return hero?hero.offsetHeight*.6:320}
function sc(){var y=window.scrollY;top.classList.toggle('sc',y>4);pasek.classList.toggle('on',y>prog()&&!kontaktWidoczny)}
window.addEventListener('scroll',sc,{passive:true});sc();
function zamknij(){menu.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.setAttribute('aria-label','Otwórz menu')}
bg.addEventListener('click',function(){var o=menu.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Zamknij menu':'Otwórz menu')});
menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',zamknij)});
d.addEventListener('keydown',function(e){if(e.key==='Escape')zamknij()});
/* zgoda cookies i mapa */
function zgoda(){try{return localStorage.getItem('zgoda')}catch(e){return null}}
var mapa=d.getElementById('mapa');
function wczytajMape(){if(!mapa||mapa.querySelector('iframe'))return;var f=d.createElement('iframe');f.src=mapa.getAttribute('data-src');f.title='Mapa dojazdu: os. Słoneczna 4, Wołomin';f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';mapa.appendChild(f)}
var cb=d.getElementById('cookies');
if(cb)cb.querySelectorAll('[data-zgoda]').forEach(function(b){b.addEventListener('click',function(){try{localStorage.setItem('zgoda',b.getAttribute('data-zgoda'))}catch(e){}cb.hidden=true;if(b.getAttribute('data-zgoda')==='tak')obserwujMape()})});
var mp=d.getElementById('mapa-pokaz');if(mp)mp.addEventListener('click',wczytajMape);
var zr=d.getElementById('zgoda-reset');if(zr)zr.addEventListener('click',function(){try{localStorage.removeItem('zgoda')}catch(e){}if(cb)cb.hidden=false});
function obserwujMape(){if(!mapa)return;if('IntersectionObserver' in window){var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){wczytajMape();o.disconnect()}},{rootMargin:'300px'});o.observe(mapa)}else wczytajMape()}
if(zgoda()==='tak')obserwujMape();
if(kontakt&&'IntersectionObserver' in window){new IntersectionObserver(function(es){kontaktWidoczny=es[0].isIntersecting;sc()},{rootMargin:'-30% 0px -30% 0px'}).observe(kontakt)}
/* przeciaganie mysza dla pasow */
function przeciagaj(el,poKoncu){var drag=null,moved=false;
  el.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||el.scrollWidth<=el.clientWidth+2)return;drag={x:e.clientX,s:el.scrollLeft};moved=false;el.style.scrollSnapType='none';e.preventDefault()});
  window.addEventListener('pointermove',function(e){if(!drag)return;var dx=e.clientX-drag.x;if(Math.abs(dx)>5)moved=true;el.scrollLeft=drag.s-dx});
  window.addEventListener('pointerup',function(){if(!drag)return;drag=null;el.style.scrollSnapType='';poKoncu&&poKoncu()});
  el.addEventListener('click',function(e){if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
}
d.querySelectorAll('.gal').forEach(function(g){var t=g.querySelector('.gal-tor'),n=t.children.length,l=g.querySelector('.licz'),p=g.querySelector('.st.p'),nx=g.querySelector('.st.n');
  if(n<2){if(p)p.remove();if(nx)nx.remove();if(l)l.remove();return}
  function i(){return Math.round(t.scrollLeft/t.clientWidth)}
  function upd(){var k=i();l.textContent=(k+1)+' / '+n;p.disabled=k<=0;nx.disabled=k>=n-1}
  function go(k){t.scrollTo({left:Math.max(0,Math.min(n-1,k))*t.clientWidth,behavior:'smooth'})}
  t.addEventListener('scroll',function(){requestAnimationFrame(upd)},{passive:true});
  p.addEventListener('click',function(e){e.stopPropagation();go(i()-1)});nx.addEventListener('click',function(e){e.stopPropagation();go(i()+1)});
  przeciagaj(t,function(){go(i())});upd();
});
var k=d.getElementById('ter');
if(k){var licz=d.getElementById('tlicz'),kp=d.getElementById('tp'),kn=d.getElementById('tn');
  var kw=function(){return k.children[0].getBoundingClientRect().width+14};
  var upd2=function(){var n=k.children.length,end=k.scrollLeft+k.clientWidth>=k.scrollWidth-4,i=Math.min(n-1,Math.round(k.scrollLeft/kw()));licz.textContent=(end?n:i+1)+' / '+n;kp.disabled=k.scrollLeft<4;kn.disabled=end};
  k.addEventListener('scroll',function(){requestAnimationFrame(upd2)},{passive:true});
  kp.addEventListener('click',function(){k.scrollBy({left:-kw(),behavior:'smooth'})});kn.addEventListener('click',function(){k.scrollBy({left:kw(),behavior:'smooth'})});upd2();}
d.querySelectorAll('.dyp,.wpisy').forEach(function(x){przeciagaj(x)});
/* lightbox */
var lb=d.getElementById('lb'),zd=[].slice.call(d.querySelectorAll('[data-lb]'));
if(lb&&zd.length){var li=lb.querySelector('img'),lp=lb.querySelector('p'),cur=0,last=null;
  var pokaz=function(i){cur=(i+zd.length)%zd.length;var b=zd[cur],im=b.querySelector('img');li.src=im.currentSrc||im.src;li.alt=im.alt;lp.textContent=im.alt+'  ('+(cur+1)+' / '+zd.length+')';var big=b.getAttribute('data-lb');setTimeout(function(){if(zd[cur]===b){var t=new Image();t.onload=function(){if(zd[cur]===b)li.src=big};t.src=big}},180)};
  zd.forEach(function(b,i){b.addEventListener('click',function(){last=b;pokaz(i);lb.classList.add('on');d.body.style.overflow='hidden';lb.querySelector('.zam').focus()})});
  var lbz=function(){lb.classList.remove('on');d.body.style.overflow='';if(last)last.focus()};
  lb.querySelector('.zam').addEventListener('click',lbz);
  lb.querySelector('.pop').addEventListener('click',function(e){e.stopPropagation();pokaz(cur-1)});
  lb.querySelector('.nas').addEventListener('click',function(e){e.stopPropagation();pokaz(cur+1)});
  lb.addEventListener('click',function(e){if(e.target===lb)lbz()});
  d.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')lbz();if(e.key==='ArrowLeft')pokaz(cur-1);if(e.key==='ArrowRight')pokaz(cur+1)});
  var tx=null;lb.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});
  lb.addEventListener('touchend',function(e){if(tx===null)return;var dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>50)pokaz(cur+(dx<0?1:-1));tx=null});
}
var form=d.getElementById('form');if(form)form.addEventListener('submit',function(e){e.preventDefault();this.classList.add('wyslano')});
})();
