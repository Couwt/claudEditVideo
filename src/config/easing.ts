import { Easing } from "remotion";

// Named easing curves for the reel, expressed with Remotion's own `Easing`
// so `interpolate()` calls stay editable in the Studio (a hand-rolled
// `t => t` function is opaque to it).
//
// The GSAP skill's curve vocabulary is the reference for which feel goes
// where; the cubic-beziers below are the equivalents.

/** Decisive settle -- GSAP's power2/3.out. Default for entrances. */
export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);

/** Eases into and out of a move -- GSAP's power2.inOut. For slides/drags. */
export const EASE_IN_OUT = Easing.bezier(0.65, 0, 0.35, 1);

/** Overshoots past the target and settles -- GSAP's back.out(1.7). */
export const EASE_BACK_OUT = Easing.bezier(0.34, 1.56, 0.64, 1);

/** Springy bounce, reserved for a single moment of impact (the click). */
export const EASE_ELASTIC_OUT = Easing.spring({ damping: 8, mass: 0.6 });

/** Gentle spring settle for cards/photos landing into place. */
export const EASE_SPRING_SETTLE = Easing.spring({ damping: 200 });
