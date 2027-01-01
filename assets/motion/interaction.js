import gsap from 'gsap';

// Each button selects a complete aligned outfit layer, with real labels in HTML.
export function mountOutfitPicker({ buttons, layers, status }) {
  if (buttons.length !== layers.length || !layers.length) throw new Error('Match every outfit layer with its labeled button');
  const originals = layers.map(layer => ({ hidden: layer.hidden, opacity: layer.style.opacity }));
  const previousPressed = buttons.map(button => button.getAttribute('aria-pressed'));
  const previousStatus = status.textContent;
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0;
  let tween;
  let context;
  layers.forEach((layer, index) => { layer.hidden = index !== active; });
  buttons.forEach((button, index) => button.setAttribute('aria-pressed', String(index === active)));

  function settle() {
    tween?.kill();
    context?.revert();
    layers.forEach((layer, index) => { layer.hidden = index !== active; });
  }
  const handlers = buttons.map((button, index) => {
    const select = () => {
      if (active === index) return;
      settle();
      const previous = layers[active];
      active = index;
      buttons.forEach((item, i) => item.setAttribute('aria-pressed', String(i === active)));
      layers[active].hidden = false;
      status.textContent = button.dataset.label || button.textContent.trim();
      if (preference.matches) return settle();
      context = gsap.context(() => {
        tween = gsap.timeline({ onComplete: settle });
        tween.to(previous, { opacity: 0, duration: 0.3 }, 0);
        tween.fromTo(layers[active], { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0);
      });
    };
    button.addEventListener('click', select);
    return select;
  });
  const onPreference = () => { if (preference.matches) settle(); };
  preference.addEventListener('change', onPreference);
  return () => {
    settle();
    buttons.forEach((button, index) => {
      button.removeEventListener('click', handlers[index]);
      if (previousPressed[index] === null) button.removeAttribute('aria-pressed');
      else button.setAttribute('aria-pressed', previousPressed[index]);
    });
    layers.forEach((layer, index) => { layer.hidden = originals[index].hidden; layer.style.opacity = originals[index].opacity; });
    status.textContent = previousStatus;
    preference.removeEventListener('change', onPreference);
  };
}

export function mountDisclosure({ button, panel }) {
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const original = { hidden: panel.hidden, expanded: button.getAttribute('aria-expanded'), height: panel.style.height, overflow: panel.style.overflow };
  let open = !panel.hidden;
  let tween;
  const settle = () => { panel.hidden = !open; panel.style.height = original.height; panel.style.overflow = original.overflow; };
  const onPreference = () => { if (preference.matches) { tween?.kill(); settle(); } };
  const toggle = () => {
    const height = panel.getBoundingClientRect().height;
    tween?.kill();
    open = !open;
    button.setAttribute('aria-expanded', String(open));
    panel.hidden = false;
    if (!open && panel.contains(document.activeElement)) button.focus();
    if (preference.matches) return settle();
    panel.style.overflow = 'hidden';
    tween = gsap.fromTo(panel, { height }, { height: open ? panel.scrollHeight : 0, duration: 0.32, ease: 'power2.inOut', onComplete: settle });
  };
  button.setAttribute('aria-expanded', String(open));
  button.addEventListener('click', toggle);
  preference.addEventListener('change', onPreference);
  return () => {
    tween?.kill();
    button.removeEventListener('click', toggle);
    preference.removeEventListener('change', onPreference);
    panel.hidden = original.hidden;
    panel.style.height = original.height;
    panel.style.overflow = original.overflow;
    if (original.expanded === null) button.removeAttribute('aria-expanded');
    else button.setAttribute('aria-expanded', original.expanded);
  };
}
