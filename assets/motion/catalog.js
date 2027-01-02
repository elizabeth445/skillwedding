import gsap from 'gsap';
import { liftLetter } from './opening.js';
import {
  openSealedLetter,
  drawCurtains,
  turnAlbumCover,
} from './material-scenes.js';

// Each track is [target, destination, seconds, absolute start]. Animate wrappers only.
export const groups = [
  'Открытия',
  'Прокрутка',
  'Свет и фон',
  'Отклик',
  'Типографика',
];
export const catalog = [];
let group = 0;
function add(name, ...tracks) {
  catalog.push({ name, group, tracks });
}
const cut = (clipPath) => ({ clipPath });
const inset = (edge) => cut('inset(' + edge + ')');
const pair = (a, b, d = 1) => [
  ['left', a, d],
  ['right', b, d, 0.06],
];
add('Письмо');
add('Сургуч');
add('Кулисы');
add('Переплёт');
add(
  'Ворота',
  ...pair(
    { rotationY: -105, transformOrigin: 'left' },
    { rotationY: 105, transformOrigin: 'right' },
  ),
);
add('Лифт', ['cover', { yPercent: -105 }, 0.85]);
add('Ирис', ['cover', cut('circle(0% at 50% 50%)'), 1]);
add(
  'Разлом',
  ...pair(
    { rotation: -20, xPercent: -127, yPercent: 110 },
    { rotation: 23, xPercent: 127, yPercent: 110 },
  ),
);
add('Свиток', ['cover', inset('50% 0% 50% 0%'), 1]);
add(
  'Футляр',
  ['cover', { xPercent: 104 }, 0.9],
  ['card', { xPercent: -6 }, 0.55],
  ['card', { xPercent: 0 }, 0.45, 0.55],
);
add('Падающий занавес', [
  'cover',
  { skewX: 7, yPercent: 120, ease: 'power3.in' },
  0.94,
]);
add('Петля', ['cover', { rotationX: 108, transformOrigin: 'bottom' }, 1]);
add('Фотозатвор', ...pair({ yPercent: -103 }, { yPercent: 103 }, 0.66));
add(
  'Веер',
  ...pair(
    { rotation: -102, transformOrigin: 'left top' },
    { rotation: 102, transformOrigin: 'right top' },
  ),
);
add('Окно', ['cover', inset('0% 50% 0% 50%'), 0.86]);
add('Диагональ', ['cover', cut('polygon(0% 0%,0% 0%,0% 0%,0% 0%)'), 1]);
add(
  'Вспышка',
  ['cover', { filter: 'brightness(4)' }, 0.42],
  ['cover', { opacity: 0 }, 0.6, 0.35],
);
add('Проход', ['cover', { scale: 2.4, opacity: 0 }, 1.25]);
add(
  'Книга с двух сторон',
  ...pair(
    { rotationY: 110, transformOrigin: 'right', opacity: 0 },
    { rotationY: -110, transformOrigin: 'left', opacity: 0 },
  ),
);
add(
  'Снятие обложки',
  ['cover', { scale: 0.86, rotation: -8 }, 0.38],
  ['cover', { xPercent: -135, rotation: -22 }, 0.65, 0.38],
);
group++;
add('Планы', ['bg', { scale: 1.24, yPercent: 6 }], ['card', { yPercent: -18 }]);
add('Приближение', ['card', { scale: 1.14 }], ['bg', { scale: 1.35 }]);
add(
  'Фокус',
  ['bg', { filter: 'blur(7px)', scale: 1.12 }],
  ['title', { letterSpacing: '.04em' }],
);
add(
  'Серпантин',
  ['card', { xPercent: -12, rotation: -5 }, 0.4],
  ['card', { xPercent: 12, rotation: 5 }, 0.6, 0.4],
);
add('Ширма', ['card', inset('0% 0% 85% 0%')]);
add('Горизонт', ['bg', { backgroundPosition: '50% 90%' }]);
add(
  'Дорога',
  ['title', { xPercent: -12, yPercent: -40 }, 0.5],
  ['title', { xPercent: 12, yPercent: 35 }, 0.5, 0.5],
);
add(
  'Отъезд',
  ['card', { scale: 0.72, yPercent: 14 }],
  ['bg', { filter: 'brightness(1.6)' }],
);
add('Наклон', ['card', { rotationX: 42, transformOrigin: 'bottom' }]);
add('Поворот листа', ['card', { rotationY: -65, transformOrigin: 'left' }]);
add('Лента', ['title', { rotation: -12, xPercent: 9 }]);
add(
  'Смена экспозиции',
  ['bg', { filter: 'grayscale(1)' }],
  ['card', { opacity: 0.64 }],
);
add('Линия времени', ['rule', { scaleX: 0, transformOrigin: 'right' }]);
add('Арка', ['card', { borderRadius: '50% 50% 0% 0%' }]);
add('Обратная тяга', ['title', { yPercent: 55 }], ['card', { yPercent: -20 }]);
add('Панорама', ['bg', { scale: 1.4, xPercent: -15 }]);
add('Уход за край', ['card', { yPercent: 155, rotation: 9 }]);
add('Витрина', ['bg', { scale: 1.3, rotation: -9 }], ['card', { rotation: 5 }]);
add('Контровой свет', ['card', { boxShadow: '0px 0px 70px 16px #fff1cd' }]);
add(
  'Пауза',
  ['card', { yPercent: -12 }, 0.3],
  ['card', { scale: 1.12 }, 0.3, 0.7],
);
group++;
for (const [name, vars] of Object.entries({
  Сумерки: { filter: 'brightness(.38) saturate(.65)' },
  'Лунный свет': { filter: 'hue-rotate(45deg) brightness(1.6)' },
  Дымка: { filter: 'blur(9px)', scale: 1.12 },
  Серебро: { filter: 'grayscale(1) contrast(1.5)' },
  Сепия: { filter: 'sepia(1)' },
  Бархат: { filter: 'contrast(1.8) saturate(1.6)' },
  Зенит: { backgroundPosition: '50% 0%' },
  Орбита: { scale: 1.55, rotation: 18 },
  Дрейф: { scale: 1.25, xPercent: 10, yPercent: -8 },
  Макро: { scale: 2, transformOrigin: '30% 40%' },
}))
  add(name, ['bg', vars, 3]);
for (const [name, end] of Object.entries({
  Луч: { xPercent: 220 },
  Отражение: { rotation: 95, xPercent: 125 },
  Рассвет: { yPercent: -60, xPercent: 150, scale: 2 },
  Затмение: { xPercent: 130, filter: 'brightness(0)' },
  Блик: { xPercent: 160, skewX: 35, scaleX: 0.35 },
}))
  add(name, ['light', end, 2]);
group++;
for (const [name, mid] of Object.entries({
  Нажим: { scale: 0.93 },
  Подъём: { y: -12, boxShadow: '0px 26px 42px 0px #0009' },
  Пружина: { scaleY: 0.83, transformOrigin: 'bottom' },
  Кивок: { rotationX: 22 },
  Выбор: { rotationY: 25 },
  Отказ: { x: -9 },
  Поворот: { rotation: 6 },
  Отметка: { outline: '3px solid #f7d98f' },
  Тиснение: { boxShadow: 'inset 0px 0px 28px 0px #603b24aa' },
  Подсветка: { filter: 'brightness(1.35)' },
  Отпечаток: { filter: 'contrast(1.8)' },
  Пульс: { scale: 1.08 },
  Образец: { backgroundColor: '#d0ad89' },
  Овал: { borderRadius: '42%' },
  Сдвиг: { skewX: -8 },
  Корешок: { rotationY: -34, transformOrigin: 'left' },
  Вкладка: { yPercent: 15 },
  Отрыв: { rotation: -9, transformOrigin: 'right top' },
  Растяжение: { scaleX: 1.13 },
  Печать: { scale: 0.88, rotation: -7 },
}))
  add(name, ['card', mid, 0.22]);
group++;
for (const [name, vars] of Object.entries({
  Разрядка: { letterSpacing: '.09em' },
  Курсив: { skewX: -14 },
  Строка: inset('0% 100% 0% 0%'),
  'Из тени': { opacity: 0, y: 14 },
  Резкость: { filter: 'blur(10px)' },
  Титры: { yPercent: 80, opacity: 0 },
  Золото: { color: '#ab752d' },
  Разворот: { rotationX: 90 },
  Литера: { scale: 0.55 },
  Рельеф: { textShadow: '3px 5px 4px #654a3680' },
}))
  add(name, ['title', vars, 0.85]);

export function compose(index, nodes) {
  const { tracks, group } = catalog[index];
  const tl = gsap.timeline({
    paused: true,
    defaults: { duration: 1, ease: group === 1 ? 'none' : 'power2.inOut' },
  });
  const { letter, pocket, flap, seal, left, right, light, cover, card } = nodes;
  if (index === 0) liftLetter({ letter, pocket, flap })(tl);
  if (index === 1)
    openSealedLetter({
      seal,
      flap,
      letter,
      clearance: letter.offsetTop + letter.offsetHeight - pocket.offsetTop + 10,
    })(tl);
  if (index === 2) drawCurtains({ left, right, light })(tl);
  if (index === 3) turnAlbumCover({ cover, spread: card })(tl);
  for (const [key, vars, duration = 1, start = 0] of tracks) {
    if (!nodes[key]) throw Error('Missing ' + key);
    if (vars.clipPath) {
      const shape = vars.clipPath.split('(')[0];
      tl.set(
        nodes[key],
        {
          clipPath: {
            circle: 'circle(75% at 50% 50%)',
            polygon: 'polygon(0% 0%,100% 0%,100% 100%,0% 100%)',
            inset: 'inset(0% 0% 0% 0%)',
          }[shape],
        },
        0,
      );
    }
    const opts = { ...vars, duration };
    if (group === 3) Object.assign(opts, { repeat: 1, yoyo: true });
    if (group === 4) tl.from(nodes[key], opts, start);
    else tl.to(nodes[key], opts, start);
  }
  return tl;
}

// Bind a guest action or scrub a section. Pass the cleanup function to the route's teardown.
export function bindEffect(name, nodes, { trigger, section, onPress } = {}) {
  const index = catalog.findIndex((x) => x.name === name);
  const group = catalog[index]?.group;
  if (!group)
    throw Error('Use mountOpening for entrances and verify the recipe name');
  if (group === 1 && !section) throw Error('Supply the scroll section');
  if (group === 3 && !trigger) throw Error('Supply a button for feedback');
  const media = gsap.matchMedia();
  const action = () => onPress?.();
  trigger?.addEventListener('click', action);
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const tl = compose(index, nodes);
    const play = () => tl.restart();
    if (group === 1) {
      let frame = 0;
      const render = () => {
        frame = 0;
        const rect = section.getBoundingClientRect();
        tl.progress(
          gsap.utils.clamp(
            0,
            1,
            (innerHeight - rect.top) / (innerHeight + rect.height),
          ),
        );
      };
      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(render);
      };
      const resize = new ResizeObserver(schedule);
      resize.observe(section);
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
      render();
      return () => {
        cancelAnimationFrame(frame);
        resize.disconnect();
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
      };
    }
    if (trigger) {
      trigger.addEventListener('click', play);
      return () => trigger.removeEventListener('click', play);
    }
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          tl.play();
          observer.disconnect();
        }
    });
    observer.observe(section || nodes[tracksKey(index)]);
    return () => observer.disconnect();
  });
  return () => {
    media.revert();
    trigger?.removeEventListener('click', action);
  };
}
function tracksKey(index) {
  return catalog[index].tracks[0][0];
}
