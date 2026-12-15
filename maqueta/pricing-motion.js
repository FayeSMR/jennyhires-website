(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches) return;

  const prices = [...document.querySelectorAll('[data-price]')];
  const states = new WeakMap();
  const format = value => '$' + Math.round(value).toLocaleString('en-US');

  function tween(price, target, duration) {
    const state = states.get(price);
    cancelAnimationFrame(state.frame);
    clearTimeout(state.entryTimer);
    price.classList.remove('pm-pop');
    const from = state.value;
    const start = performance.now();
    const tick = now => {
      const progress = motion.matches ? 1 : Math.min(1, (now - start) / duration);
      state.value = from + (target - from) * (1 - Math.pow(1 - progress, 3));
      price.textContent = format(state.value);
      if (progress < 1) state.frame = requestAnimationFrame(tick);
      else price.classList.add('pm-pop');
    };
    // Restore the current animated value after the billing handler writes its new total.
    price.textContent = format(from);
    state.frame = requestAnimationFrame(tick);
  }

  prices.forEach(price => {
    const value = Number(price.textContent.replace(/[^0-9.]/g, '')) || 0;
    states.set(price, { value, changed: false });
    // Billing changes are explicit, so animation frames cannot be mistaken for new prices.
    price.addEventListener('jenny:price-change', event => {
      states.get(price).changed = true;
      tween(price, event.detail.total, 650);
    });
  });

  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    observer.unobserve(entry.target);
    entry.target.classList.add('pm-in');
    const price = entry.target.querySelector('[data-price]');
    if (!price) return;
    const state = states.get(price);
    // A selection made before the card appears takes precedence over the entry count-up.
    if (state.changed) return;
    const target = state.value;
    state.value = 0;
    price.textContent = format(0);
    state.entryTimer = setTimeout(() => tween(price, target, 1100), 250);
  }), { threshold: .25 });
  document.querySelectorAll('.pr-card').forEach((card, index) => {
    card.classList.add('pm');
    card.style.setProperty('--pd', index * 120 + 'ms');
    observer.observe(card);
  });
})();
