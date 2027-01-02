import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { createServer } from 'vite';
const server = await createServer({
  server: { host: '127.0.0.1', port: 5280 },
});
await server.listen();
let browser;
try {
  browser = await chromium.launch({ channel: 'chrome' });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error' || m.type() === 'warning') errors.push(m.text());
  });
  const base = server.resolvedUrls.local[0];
  await page.goto(base + 'examples/motion-lab/studio.html');
  await page.waitForSelector('[aria-pressed=true]');
  await page.click('#play');
  await page.waitForFunction(
    () => +document.querySelector('#veil').dataset.t === 1,
  );
  await page.click('#colors button:nth-child(2)');
  await page.click('#colors button:last-child');
  await page.waitForFunction(
    () => document.querySelector('#sample').textContent === 'Индиго',
  );
  await page.click('#reply');
  await page.waitForFunction(
    () => document.querySelector('#ink').width === 240,
  );
  await page.goto(base + 'assets/weddings/compare.html');
  assert.equal(await page.locator('header button').count(), 28);
  await page.evaluate(async () => {
    for (const b of document.querySelectorAll('header button')) {
      b.click();
      await document.querySelector('img').decode();
    }
  });
  await page.goto(base + 'examples/motion-lab/');
  await page.waitForSelector('aside button', { timeout: 4000 });
  for (const [width, height] of [
    [1440, 900],
    [820, 1080],
    [375, 740],
  ]) {
    await page.setViewportSize({ width, height });
    const result = await page.evaluate(() => {
      const all = (s) => [...document.querySelectorAll(s)];
      const seek = (n) => {
        const el = document.querySelector('input');
        el.value = n;
        el.dispatchEvent(new Event('input'));
      };
      const frame = () =>
        all('#stage span')
          .map((el) => el.style.cssText)
          .join('|');
      const failures = [];
      let count = 0;
      for (let g = 0; g < 5; g++) {
        all('nav button')[g].click();
        for (let k = 0; k < all('aside button').length; k++) {
          all('aside button')[k].click();
          count++;
          const name = all('aside button')[k].textContent;
          seek(0);
          const start = frame();
          seek(500);
          if (frame() === start) failures.push(name + ' static');
          seek(1000);
          if (document.documentElement.scrollWidth > innerWidth)
            failures.push(name + ' overflow');
          if (g === 0 && k < 2) {
            const rect = (s) =>
              document.querySelector(s).getBoundingClientRect();
            if (
              rect('.letter').bottom > rect('.pocket').top ||
              rect('.letter').top < rect('#stage').top
            )
              failures.push(name + ' clearance');
          }
        }
      }
      return { count, failures };
    });
    console.log(width, result);
    assert.equal(result.count, 85);
    assert.deepEqual(result.failures, []);
  }
  const invisible = [];
  const stage = page.locator('#stage');
  const seek = async (n) =>
    page.locator('input').evaluate((el, v) => {
      el.value = v;
      el.dispatchEvent(new Event('input'));
    }, n);
  for (const group of await page.locator('nav button').all()) {
    await group.click();
    for (const button of await page.locator('aside button').all()) {
      await button.click();
      await seek(0);
      const start = await stage.screenshot();
      await seek(500);
      if (start.equals(await stage.screenshot()))
        invisible.push(await button.textContent());
    }
  }
  assert.deepEqual(invisible, []);
  await page.locator('nav button').first().click();
  await page.locator('#stage').press('Enter');
  await page.locator('#play').click();
  await page.waitForFunction(
    () => document.querySelector('input').value === '1000',
    null,
    { timeout: 3500 },
  );
  await page.locator('nav button').nth(1).click();
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForFunction(
    () => +document.querySelector('input').value > 950,
    null,
    { timeout: 2000 },
  );
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('nav button').first().click();
  await page.locator('#stage').click();
  assert.equal(await page.locator('input').inputValue(), '1000');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  assert.equal(await page.locator('article').count(), 10);
  await page.evaluate(async () => {
    for (const row of document.querySelectorAll('article')) {
      const image = new Image();
      image.src = row.querySelector('a').href;
      await image.decode();
      for (const button of row.querySelectorAll('button')) {
        button.click();
        if (
          document.querySelector('aside [aria-pressed=true]').textContent !==
          button.textContent
        )
          throw Error('Wrong recipe');
      }
    }
    const { mountOpening } = await import('/assets/motion/opening.js');
    const { mountOutfitPicker, mountDisclosure } =
      await import('/assets/motion/interaction.js');
    const { bindEffect } = await import('/assets/motion/catalog.js');
    const { mountSmoothScroll } = await import('/assets/motion/scroll.js');
    const stop = await mountSmoothScroll();
    stop();
    const fixture = document.createElement('div');
    document.body.append(fixture);
    fixture.innerHTML =
      '<div><button>Open</button></div><section><h2 tabindex="-1">Hi</h2><button>Gold</button><button>Red</button><div></div><div></div><output></output><button>More</button><div hidden>Map</div></section>';
    const [entrance, content] = fixture.children;
    const [focusTarget, a, b, x, y, status, button, panel] = content.children;
    let count = 0;
    const entry = mountOpening({
      entrance,
      content,
      focusTarget,
      trigger: entrance.firstChild,
      build: (t) => t.to(entrance, { opacity: 0 }),
      onOpen: () => count++,
    });
    entry.open();
    entry.open();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    if (count !== 1 || document.activeElement !== focusTarget || content.inert)
      throw Error('Entrance');
    const picker = mountOutfitPicker({
      buttons: [a, b],
      layers: [x, y],
      status,
    });
    const disclosure = mountDisclosure({ button, panel });
    const feedback = bindEffect(
      'Нажим',
      { card: b },
      { trigger: b, onPress: () => count++ },
    );
    const scroll = bindEffect('Арка', { card: x }, { section: content });
    const type = bindEffect('Разрядка', { title: focusTarget });
    b.click();
    a.click();
    b.click();
    button.click();
    button.click();
    button.click();
    await new Promise((resolve) => setTimeout(resolve, 600));
    if (
      !x.hidden ||
      y.hidden ||
      status.textContent !== 'Red' ||
      panel.hidden ||
      count !== 3
    )
      throw Error('Interrupted controls');
    for (const dispose of [type, scroll, feedback, disclosure, picker])
      dispose();
    entry.destroy();
    fixture.remove();
  });
  assert.deepEqual([...new Set(errors)], []);
} finally {
  await browser?.close();
  await server.close();
}
