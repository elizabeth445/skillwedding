import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// A scoped owner. Call its disposer on unmount or before rebuilding the section.
export function mountScrollDepth({ section, background, foreground, photo }) {
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const timeline = gsap.timeline({ scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.65 } });
    if (background) timeline.fromTo(background, { yPercent: -5 }, { yPercent: 5, ease: 'none', duration: 1 }, 0);
    if (foreground) timeline.fromTo(foreground, { yPercent: 8 }, { yPercent: -8, ease: 'none', duration: 1 }, 0);
    if (photo) timeline.fromTo(photo, { clipPath: 'inset(7% 5% 7% 5%)', scale: 1.04 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, ease: 'none', duration: 1 }, 0);
  }, section);
  return () => media.revert();
}

export function mountProgram({ section, entries }) {
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from(entries, { y: 22, rotationX: 7, opacity: 0.35, duration: 0.7, stagger: 0.12, ease: 'power2.out', scrollTrigger: { trigger: section, start: 'top 78%', once: true } });
  }, section);
  return () => media.revert();
}

// Await after opening. Only mount once per page. Touch remains native.
export async function mountSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const { default: Lenis } = await import('lenis');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const lenis = new Lenis({ autoRaf: false, smoothWheel: true, syncTouch: false, anchors: true });
  const update = () => ScrollTrigger.update();
  const tick = time => lenis.raf(time * 1000);
  lenis.on('scroll', update);
  gsap.ticker.add(tick);
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let disposed = false;
  function dispose() {
    if (disposed) return;
    disposed = true;
    preference.removeEventListener('change', onPreference);
    gsap.ticker.remove(tick);
    lenis.off('scroll', update);
    lenis.destroy();
  }
  function onPreference() {
    if (preference.matches) dispose();
  }
  preference.addEventListener('change', onPreference);
  return dispose;
}
