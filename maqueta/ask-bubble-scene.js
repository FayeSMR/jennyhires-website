// El globo "Ask me" se esconde mientras la escena de Solutions está en pantalla, porque cae encima de la tarjeta de la demo.
(() => {
  const t = document.querySelector('.ssp');
  if (!t || !('IntersectionObserver' in window)) return;
  new IntersectionObserver(([e]) => document.documentElement.classList.toggle('ask-quiet', e.isIntersecting)).observe(t);
})();
