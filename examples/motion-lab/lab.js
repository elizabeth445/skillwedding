import { catalog, groups, compose } from '../../assets/motion/catalog.js';
const $ = (s) => document.querySelector(s);
const stage = $('#stage'),
  slider = $('input'),
  reduce = matchMedia('(prefers-reduced-motion: reduce)');
let tl, current;
function buttons(selector, items, action) {
  $(selector).replaceChildren(
    ...items.map(([label, id, active]) => {
      const b = document.createElement('button');
      b.textContent = label;
      b.setAttribute('aria-pressed', active);
      b.onclick = () => {
        action(id);
        $(selector)
          .querySelector('[aria-pressed=true]')
          .focus({ preventScroll: true });
      };
      return b;
    }),
  );
}
function play() {
  reduce.matches ? tl.progress(1).pause() : tl.restart();
}
function show(i) {
  tl?.kill();
  current = i;
  const { name, group, tracks } = catalog[i];
  document.body.classList.toggle('scrub', group === 1);
  buttons(
    'nav',
    groups.map((g, k) => [g, k, k === group]),
    (k) => show(catalog.findIndex((x) => x.group === k)),
  );
  buttons(
    'aside',
    catalog
      .map((x, k) => [x.name, k, k === i])
      .filter((x) => catalog[x[1]].group === group),
    show,
  );
  $('aside [aria-pressed=true]').scrollIntoView({
    block: 'nearest',
    inline: 'nearest',
  });
  stage.innerHTML =
    '<span class="bg"></span><span class="light"></span>' +
    (i < 2
      ? '<span class="mail"><span class="letter">Міра і Лев</span><span class="pocket"></span><span class="flap"><span class="seal">М</span></span></span>'
      : '<span class="card"><span class="title">Міра і Лев</span><span class="rule"></span></span>' +
        (group
          ? ''
          : i === 2 || tracks[0]?.[0] === 'left'
            ? '<span class="left"></span><span class="right"></span>'
            : '<span class="cover"></span>'));
  stage.dataset.family = group;
  stage.dataset.effect = i;
  tl = compose(
    i,
    Object.fromEntries(
      [...stage.querySelectorAll('span')].map((el) => [el.className, el]),
    ),
  );
  if (i < 2)
    tl.fromTo(
      $('.mail'),
      { y: () => -stage.clientHeight * 0.43 + $('.mail').offsetHeight / 2 },
      { y: 0, duration: 0.82, ease: 'power2.inOut' },
      0.15,
    );
  const update = () => {
    slider.value = tl.progress() * 1000;
    $('output').value = tl.time().toFixed(2) + ' с';
  };
  tl.eventCallback('onUpdate', update);
  update();
  $('p').textContent =
    name +
    ' · ' +
    tl.duration().toFixed(2) +
    ' с · ' +
    (group === 1
      ? 'Прокрутите страницу или передвиньте ползунок.'
      : 'Нажмите на сцену или выберите кадр.');
  history.replaceState(null, '', '#' + (i + 1));

  if (reduce.matches) tl.progress(1);
  else if (group !== 0 && group !== 1) play();
}
slider.oninput = () => {
  tl.pause().progress(+slider.value / 1000);
};
$('#play').onclick = stage.onclick = play;
addEventListener(
  'scroll',
  () => {
    if (catalog[current].group === 1 && !reduce.matches) {
      const main = $('main');
      tl.pause().progress(
        Math.max(
          0,
          Math.min(
            1,
            (8 - main.getBoundingClientRect().top) /
              (main.offsetHeight - innerHeight),
          ),
        ),
      );
    }
  },
  { passive: true },
);
reduce.onchange = () => show(current);
new ResizeObserver(() => {
  if (current < 2) {
    const p = tl.progress(),
      playing = tl.isActive();
    show(current);
    tl.progress(p);
    if (playing) tl.play();
  }
}).observe(stage);
show(catalog[+location.hash.slice(1) - 1] ? +location.hash.slice(1) - 1 : 0);

import { briefs } from './briefs.js';
const list = document.querySelector('details div');
for (const [name, board, note, ...ids] of briefs) {
  const row = document.createElement('article');
  const ref = document.createElement('a');
  ref.href = new URL(
    `../../assets/weddings/${board}.png`,
    import.meta.url,
  ).href;
  ref.textContent = name;
  ref.target = '_blank';
  row.append(ref, document.createTextNode(note));
  const actions = document.createElement('div');
  for (const id of ids) {
    const b = document.createElement('button');
    b.textContent = catalog[id - 1].name;
    b.onclick = () => {
      $('details').open = false;
      show(id - 1);
      stage.focus({ preventScroll: true });
      stage.scrollIntoView({ block: 'center' });
    };
    actions.append(b);
  }
  row.append(actions);
  list.append(row);
}
