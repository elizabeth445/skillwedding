import gsap from 'gsap';

// Use a prepared closed object, front and back flap faces, and an aligned pocket.
// Travel distances are CSS pixels measured in the scene's own coordinate space.
export function openSealedLetter({ seal, flap, letter, clearance, lift = clearance + 28 }) {
  return timeline => {
    timeline
      .addLabel('contact')
      .to(seal, { scale: 0.96, duration: 0.11, ease: 'power2.out' }, 'contact')
      .to(seal, {
        x: 10,
        y: 7,
        rotation: -8,
        opacity: 0,
        duration: 0.25,
        ease: 'power2.in',
      }, 'contact+=0.12')
      .addLabel('release', 'contact+=0.31')
      .to(flap, {
        rotationX: 172,
        transformOrigin: 'center top',
        duration: 0.67,
        ease: 'power2.inOut',
      }, 'release')
      .addLabel('letter', 'release+=0.53')
      .to(letter, { y: -clearance, duration: 0.47, ease: 'power2.inOut' }, 'letter')
      .set(letter, { zIndex: 6 }, 'letter+=0.47')
      .to(letter, { y: -lift, duration: 0.34, ease: 'power2.out' }, 'letter+=0.47');
  };
}

// Keep the spine in place. Supply both faces inside the cover transform node.
export function turnAlbumCover({ cover, spread }) {
  return timeline => {
    timeline
      .to(cover, { rotationY: -12, transformOrigin: 'left center', duration: 0.18, ease: 'power2.out' })
      .to(cover, { rotationY: -165, duration: 0.92, ease: 'power3.inOut' })
      .fromTo(spread, { opacity: 0.55 }, { opacity: 1, duration: 0.56, ease: 'power1.out' }, 0.43);
  };
}

// Use separately posed drape layers and a static track above the transforms.
export function drawCurtains({ left, right, light }) {
  return timeline => {
    timeline
      .to(left, { xPercent: -4, scaleX: 0.98, transformOrigin: 'left top', duration: 0.2 }, 0)
      .to(right, { xPercent: 4, scaleX: 0.98, transformOrigin: 'right top', duration: 0.2 }, 0.04)
      .to(left, { xPercent: -84, scaleX: 0.55, duration: 1, ease: 'power2.inOut' }, 0.2)
      .to(right, { xPercent: 84, scaleX: 0.55, duration: 1, ease: 'power2.inOut' }, 0.26);
    if (light) timeline.to(light, { opacity: 1, duration: 0.55, ease: 'power2.out' }, 0.43);
  };
}

// Put the photo behind the stationary lip until its bottom edge clears.
export function slidePhotoSleeve({ photo, pullTab, clearance, lift = clearance + 18 }) {
  return timeline => {
    timeline
      .to(pullTab, { y: -6, duration: 0.13, ease: 'power2.out' })
      .to([photo, pullTab], { y: -clearance, duration: 0.75, ease: 'power3.inOut' })
      .set(photo, { zIndex: 6 })
      .to(photo, { y: -lift, rotation: 0, duration: 0.28, ease: 'power2.out' });
  };
}

// The tilt carrier must be separate from the inner node owned by a scene timeline.
export function mountPropParallax({ surface, carrier, maxTilt = 4 }) {
  const preference = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
  let stop;

  function start() {
    const initialTransform = carrier.style.transform;
    const angles = { x: 0, y: 0 };
    let active = true;
    const render = () => {
      if (!active) return;
      carrier.style.transform = `rotateX(${angles.x}deg) rotateY(${angles.y}deg)`;
    };
    const rotateX = gsap.quickTo(angles, 'x', { duration: 0.4, ease: 'power2.out', onUpdate: render });
    const rotateY = gsap.quickTo(angles, 'y', { duration: 0.4, ease: 'power2.out', onUpdate: render });

    function move(event) {
      const bounds = surface.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
      const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
      rotateX(-vertical * 2 * maxTilt);
      rotateY(horizontal * 2 * maxTilt);
    }

    function reset() {
      rotateX(0);
      rotateY(0);
    }

    surface.addEventListener('pointermove', move);
    surface.addEventListener('pointerleave', reset);
    return () => {
      active = false;
      surface.removeEventListener('pointermove', move);
      surface.removeEventListener('pointerleave', reset);
      rotateX.tween.kill();
      rotateY.tween.kill();
      carrier.style.transform = initialTransform;
    };
  }

  function sync() {
    stop?.();
    stop = preference.matches ? start() : undefined;
  }

  preference.addEventListener('change', sync);
  sync();
  // Call before starting the opening and on unmount. Revert clears the carrier transform.
  return () => {
    preference.removeEventListener('change', sync);
    stop?.();
    stop = undefined;
  };
}
