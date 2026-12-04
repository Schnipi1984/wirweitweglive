(function(){
function init(){
  if(!window.matchMedia||!window.matchMedia('(max-width:700px)').matches)return;
  var nav=document.querySelector('.hnav');if(!nav)return;
  var ul=nav.querySelector('ul');if(!ul||nav.querySelector('.hnav-btn'))return;
  function mk(dir){var b=document.createElement('button');b.type='button';b.className='hnav-btn hnav-'+dir;b.setAttribute('aria-label',dir==='next'?'Weitere Kapitel':'Vorherige Kapitel');b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(dir==='next'?'M9 5l7 7-7 7':'M15 5l-7 7 7 7')+'"/></svg>';nav.appendChild(b);b.addEventListener('click',function(){ul.scrollBy({left:(dir==='next'?1:-1)*Math.round(ul.clientWidth*.6),behavior:'smooth'})});return b}
  var n=mk('next'),p=mk('prev');
  function upd(){var max=ul.scrollWidth-ul.clientWidth-4;n.classList.toggle('is-off',ul.scrollLeft>=max);p.classList.toggle('is-off',ul.scrollLeft<=4)}
  ul.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);upd();setTimeout(upd,600);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
