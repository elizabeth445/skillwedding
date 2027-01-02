// Sample these functions from an existing animation clock. Progress is normalized.
export function wheelDegrees(distance, radius) {
  if (!(radius > 0)) throw new RangeError('Measure a visible wheel first');
  return ((distance / radius) * 180) / Math.PI;
}

export function swing(progress, amplitude, cycles = 1.5) {
  return (
    amplitude * Math.sin(progress * cycles * 2 * Math.PI) * (1 - progress) ** 2
  );
}

export function landing(progress, height) {
  const fall = Math.min(1, progress / 0.65);
  if (fall < 1) return -height * (1 - fall * fall);
  const rebound = (progress - 0.65) / 0.35;
  return (
    -height *
    0.14 *
    Math.abs(Math.sin(rebound * Math.PI * 2)) *
    (1 - rebound) ** 2
  );
}

export function contact(lift, maximum) {
  const gap = Math.min(1, Math.abs(lift) / Math.max(1, maximum));
  return { opacity: 0.32 - 0.23 * gap, blur: 2 + 9 * gap };
}
