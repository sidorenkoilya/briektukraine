const menuButton=document.querySelector('.menu');
const nav=document.querySelector('nav');
menuButton?.addEventListener('click',()=>{
  nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded',nav.classList.contains('open')?'true':'false');
});
nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>nav.classList.remove('open')));

// Reveal sections and product cards as they enter the viewport.
const revealTargets=document.querySelectorAll('.hero-copy,.hero-visual,.section-head,.product,.choose-grid article,.delivery-copy,.truck-card,footer>div');
revealTargets.forEach(el=>el.classList.add('reveal'));
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
    });
  },{threshold:.12,rootMargin:'0px 0px -35px 0px'});
  revealTargets.forEach(el=>observer.observe(el));
}else revealTargets.forEach(el=>el.classList.add('visible'));

// Product buttons carry the chosen product into the delivery call action.
const orderLinks=document.querySelectorAll('.order-link');
const deliveryTitle=document.querySelector('.delivery-copy h2');
const deliveryText=document.querySelector('.delivery-copy>p:not(.eyebrow)');
orderLinks.forEach(link=>link.addEventListener('click',()=>{
  const product=link.dataset.product;
  if(deliveryTitle) deliveryTitle.innerHTML='ЗАМОВИТИ<br><em>'+product.toUpperCase()+'</em>';
  if(deliveryText) deliveryText.textContent='Ви обрали '+product+'. Зателефонуйте — узгодимо обсяг, наявність, вартість і адресу доставки.';
}));
