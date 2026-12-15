const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { runInNewContext } = require('node:vm');
const { join } = require('node:path');

// Run both production scripts with a controlled clock to exercise interrupted animations.
function setup(reducedMotion = false) {
  let now = 0, nextId = 0, observer;
  const frames = new Map(), timers = new Map();
  function element(dataset = {}) {
    const listeners = new Map(), classes = new Set(), attrs = {};
    return {
      dataset, textContent: '', hidden: false,
      classList: {
        add: name => classes.add(name), remove: name => classes.delete(name),
        toggle: (name, active) => active ? classes.add(name) : classes.delete(name)
      },
      style: { setProperty() {} },
      setAttribute: (name, value) => { attrs[name] = value; },
      getAttribute: name => attrs[name],
      addEventListener: (type, fn) => listeners.set(type, fn),
      dispatchEvent: event => listeners.get(event.type)?.(event),
      click() { this.dispatchEvent({ type: 'click' }); }
    };
  }
  const periods = [element({ period: '1' }), element({ period: '12' })];
  const units = [element(), element(), element()];
  const prices = [{ price: '50' }, { price: '250', annual: '217' }, { price: '150', annual: '130' }].map(data => {
    const price = element(data), was = data.annual ? element({ was: data.price }) : null;
    const tag = was ? element() : null;
    price.textContent = '$' + data.price;
    price.parentElement = { querySelector: selector => selector === '[data-was]' ? was : tag };
    return price;
  });
  const cards = prices.map(price => ({ ...element(), querySelector: () => price }));
  const context = {
    document: { querySelectorAll: selector => ({ '[data-period]': periods, '[data-price]': prices, '[data-price-period]': units, '.pr-card': cards })[selector] },
    matchMedia: () => ({ matches: reducedMotion }),
    performance: { now: () => now },
    requestAnimationFrame: callback => { const id = ++nextId; frames.set(id, callback); return id; },
    cancelAnimationFrame: id => frames.delete(id),
    setTimeout: (callback, delay) => { const id = ++nextId; timers.set(id, { callback, at: now + delay }); return id; },
    clearTimeout: id => timers.delete(id),
    CustomEvent: class { constructor(type, options) { this.type = type; this.detail = options.detail; } },
    IntersectionObserver: class {
      constructor(callback) { observer = callback; }
      observe() {}
      unobserve() {}
    }
  };
  for (const file of ['local-pricing.js', 'pricing-motion.js']) {
    runInNewContext(readFileSync(join(__dirname, '../maqueta', file), 'utf8'), context);
  }
  function advance(duration) {
    const end = now + duration;
    while (now < end) {
      now = Math.min(now + 16, end);
      for (const [id, timer] of [...timers]) {
        if (timer.at <= now) { timers.delete(id); timer.callback(); }
      }
      const callbacks = [...frames.values()]; frames.clear();
      callbacks.forEach(callback => callback(now));
    }
  }
  return {
    periods, prices, units, advance,
    reveal: () => observer?.(cards.map(target => ({ target, isIntersecting: true })))
  };
}

function assertPeriod(page, yearly) {
  assert.deepEqual(page.prices.map(price => price.textContent), yearly ? ['$600', '$2,604', '$1,560'] : ['$50', '$250', '$150']);
  assert.ok(page.units.every(unit => unit.textContent === (yearly ? ' per seat / year' : ' per seat / month')));
  for (const price of page.prices.slice(1)) {
    assert.equal(price.parentElement.querySelector('[data-was]').hidden, !yearly);
    assert.equal(price.parentElement.querySelector('[data-save]').hidden, !yearly);
  }
  assert.equal(page.periods[yearly ? 1 : 0].getAttribute('aria-pressed'), 'true');
}

test('rapid billing changes finish at the last selected period', () => {
  const page = setup(); page.reveal(); page.advance(1500);
  page.periods[1].click(); page.advance(120); page.periods[0].click(); page.advance(1500);
  assertPeriod(page, false);
  page.periods[1].click(); page.advance(80); page.periods[0].click(); page.advance(80);
  page.periods[1].click(); page.advance(1500);
  assertPeriod(page, true);
});

for (const elapsed of [0, 400]) {
  test(`billing selection overrides entry animation at ${elapsed}ms`, () => {
    const page = setup(); page.reveal(); page.advance(elapsed);
    page.periods[1].click(); page.advance(2000);
    assertPeriod(page, true);
  });
}

test('a card revealed after selection cannot restore its initial monthly total', () => {
  const page = setup(); page.periods[1].click(); page.advance(100);
  page.reveal(); page.advance(2000);
  assertPeriod(page, true);
});

test('reduced motion keeps immediate, correct billing updates', () => {
  const page = setup(true);
  page.periods[1].click(); assertPeriod(page, true);
  page.periods[0].click(); assertPeriod(page, false);
});
