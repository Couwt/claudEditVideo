// GSAP-equivalent easing curves (see greensock/gsap-skills' gsap-core
// reference), reimplemented as plain t->t functions so they can be used
// with Remotion's `interpolate(..., { easing })`, which needs a pure
// function of normalized time rather than GSAP's runtime ticker --
// GSAP itself doesn't fit Remotion's frame-seek render model, but its
// curve vocabulary (power/back/elastic) is what gives motion that
// "considered" feel instead of ad hoc spring guesses.

export const powerOut = (power: number) => (t: number) => 1 - Math.pow(1 - t, power);

export const powerInOut = (power: number) => (t: number) =>
  t < 0.5
    ? Math.pow(2 * t, power) / 2
    : 1 - Math.pow(2 * (1 - t), power) / 2;

// GSAP's back.out(overshoot) -- overshoots past 1 then settles, the
// "pop" feel used for icons and buttons landing into place.
export const backOut =
  (overshoot = 1.7) =>
  (t: number) => {
    const s = overshoot;
    const p = t - 1;
    return p * p * ((s + 1) * p + s) + 1;
  };

// GSAP's elastic.out(amplitude, period) -- a springy overshoot with a
// couple of decaying oscillations, reserved for one "juicy" moment
// (the click feedback) rather than everything.
export const elasticOut =
  (amplitude = 1, period = 0.3) =>
  (t: number) => {
    if (t === 0 || t === 1) return t;
    const s = (period / (2 * Math.PI)) * Math.asin(1 / amplitude);
    return (
      amplitude * Math.pow(2, -10 * t) * Math.sin(((t - s) * (2 * Math.PI)) / period) + 1
    );
  };
