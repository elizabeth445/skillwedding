import gsap from 'gsap';

// Supply real DOM nodes. The timeline callback animates only the entrance art.
export function mountOpening({ entrance, content, trigger, focusTarget, build, onOpen = () => {}, bypass = false }) {
  const original = { entranceHidden: entrance.hidden, contentHidden: content.hidden, inert: content.inert };
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let state = 'ready';
  let timeline;
  let context;

  function finish() {
    if (state === 'open' || state === 'destroyed') return;
    timeline?.kill();
    state = 'open';
    entrance.dataset.state = state;
    entrance.hidden = true;
    content.hidden = false;
    content.inert = false;
    try {
      onOpen();
    } finally {
      // Caller supplies a heading with tabindex=-1.
      focusTarget?.focus({ preventScroll: true });
    }
  }

  function open() {
    if (state !== 'ready') return;
    if (preference.matches) return finish();
    state = 'playing';
    entrance.dataset.state = state;
    try {
      context = gsap.context(() => {
        timeline = gsap.timeline({ paused: true, onComplete: finish });
        build(timeline);
        timeline.play(0);
      }, entrance);
    } catch (error) {
      finish();
      console.error('Entrance animation failed', error);
    }
  }

  const onKey = event => {
    if (event.key === 'Escape') finish();
  };
  const onPreference = () => {
    if (preference.matches && state === 'playing') finish();
  };
  entrance.hidden = false;
  content.hidden = true;
  content.inert = true;
  entrance.dataset.state = state;
  trigger.addEventListener('click', open);
  entrance.ownerDocument.addEventListener('keydown', onKey);
  preference.addEventListener('change', onPreference);
  if (bypass) finish();

  return {
    open,
    skip: finish,
    get state() { return state; },
    destroy() {
      state = 'destroyed';
      timeline?.kill();
      context?.revert();
      trigger.removeEventListener('click', open);
      entrance.ownerDocument.removeEventListener('keydown', onKey);
      preference.removeEventListener('change', onPreference);
      entrance.hidden = original.entranceHidden;
      content.hidden = original.contentHidden;
      content.inert = original.inert;
      delete entrance.dataset.state;
    },
  };
}

export function hingedReveal({ left, right, light }) {
  return timeline => {
    timeline.to([left, right], { z: 4, duration: 0.12 });
    if (light) timeline.fromTo(light, { opacity: 0 }, { opacity: 0.8, duration: 0.8 }, 0.12);
    timeline.to(left, { rotationY: -108, transformOrigin: '0% 50%', duration: 1.45, ease: 'power2.inOut' }, 0.12);
    timeline.to(right, { rotationY: 108, transformOrigin: '100% 50%', duration: 1.45, ease: 'power2.inOut' }, 0.19);
  };
}

export function tearTicket({ ticket, stub }) {
  return timeline => {
    timeline.to(stub, { rotationY: -14, transformOrigin: '0% 50%', duration: 0.16 });
    timeline.to(stub, { xPercent: 35, yPercent: 44, rotation: 16, rotationY: -40, duration: 0.7, ease: 'power2.in' });
    timeline.to(ticket, { rotation: 0, scale: 1.06, duration: 0.75, ease: 'power3.out' }, 0.55);
    timeline.to(stub, { autoAlpha: 0, duration: 0.18 }, 0.9);
  };
}

// Pieces start assembled. Their order and travel describe the chosen object.
export function separatePieces({ pieces, distance = 110 }) {
  return timeline => {
    timeline.to(pieces, { z: 12, duration: 0.13 });
    timeline.to(pieces, {
      xPercent: index => (index % 2 ? 1 : -1) * distance,
      yPercent: index => (index % 3 - 1) * 45,
      rotation: index => (index % 2 ? 1 : -1) * 9,
      z: index => 50 + index * 8,
      duration: 1.25,
      stagger: 0.055,
      ease: 'power3.inOut',
    });
  };
}

// Pocket and letter share the same unscaled offset parent. Keep the pocket above the letter.
export function liftLetter({ flap, letter, pocket = flap }) {
  return timeline => timeline
    .to(flap, { rotationX: 178, transformOrigin: '50% 0%', duration: .7, ease: 'power2.inOut' })
    .set(flap, { zIndex: 0 })
    .to(letter, { y: () => -Math.max(0, letter.offsetTop + letter.offsetHeight - pocket.offsetTop + 12),
      duration: .95, ease: 'power2.inOut' });
}
