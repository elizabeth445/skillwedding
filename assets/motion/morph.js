// All poses use center coordinates and a width in the same coordinate space.
export function easePhase(value) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

export function morphPose(source, destination, progress, lift = 0) {
  const t = easePhase(progress);
  const mix = (key) => source[key] + (destination[key] - source[key]) * t;
  return {
    x: mix('x'),
    y: mix('y') - 4 * lift * t * (1 - t),
    width: mix('width'),
    tint: t,
  };
}

// Separate before growing. Every destination uses the same clock and easing.
export function splitPose(source, destination, progress, lift = 0) {
  const pose = morphPose(source, destination, progress, lift);
  const grow = easePhase((progress - 0.14) / 0.86);
  pose.width = source.width + (destination.width - source.width) * grow;
  return pose;
}
