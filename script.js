
(function(){
  const langs = document.querySelectorAll('.lang');
  const trans = document.querySelectorAll('[data-fr]');
  function setLang(l){
    trans.forEach(el=>{
      const fr = el.getAttribute('data-fr') || '';
      const en = el.getAttribute('data-en') || fr;
      el.textContent = (l==='en') ? en : fr;
    });
    document.documentElement.lang = (l==='en') ? 'en' : 'fr';
    langs.forEach(b=> b.classList.toggle('active', b.dataset.lang===l));
  }
  langs.forEach(b=> b.addEventListener('click', ()=> setLang(b.dataset.lang)));
  setLang('fr');
})();

document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const target = document.querySelector(this.getAttribute('href'));
    if(target){ e.preventDefault(); target.scrollIntoView({behavior:'smooth', block:'start'}); }
  });
});
