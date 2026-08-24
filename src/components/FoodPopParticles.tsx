import { Interactive, interpolate, random, useCurrentFrame } from "remotion";
import { EASE_BACK_OUT } from "../config/easing";

type Props = {
  originXPercent: number;
  originYPercent: number;
  popFrames: number[];
  name: string;
};

// A handful of "food chunk" blobs that pop up from the bowl and settle
// back down, timed to the food-pop SFX bursts. The one deliberately
// playful effect in the reel -- used once, not on every clip. Sized and
// outlined to read against the food rather than blend into it.
export const FoodPopParticles: React.FC<Props> = ({
  originXPercent,
  originYPercent,
  popFrames,
  name,
}) => {
  const frame = useCurrentFrame();

  const particles = popFrames.flatMap((popFrame, burstIndex) =>
    Array.from({ length: 5 }).map((_, i) => {
      const seed = `${burstIndex * 10 + i}`;
      return {
        key: seed,
        x: (random(`x-${seed}`) - 0.5) * 170,
        delay: popFrame + Math.floor(random(`d-${seed}`) * 3),
        size: 30 + random(`s-${seed}`) * 22,
        rotation: (random(`r-${seed}`) - 0.5) * 180,
      };
    }),
  );

  return (
    <>
      {particles.map((p) => {
        const local = frame - p.delay;
        if (local < 0 || local > 26) return null;

        // arc: rises fast, hangs, drops back
        const lift = interpolate(local, [0, 13, 26], [0, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_BACK_OUT,
        });

        return (
          <Interactive.Div
            key={p.key}
            name={`${name} chunk ${p.key}`}
            style={{
              position: "absolute",
              left: `calc(${originXPercent}% + ${p.x.toFixed(1)}px)`,
              top: `${originYPercent}%`,
              width: p.size,
              height: p.size,
              borderRadius: "45% 55% 60% 40%",
              background:
                "radial-gradient(circle at 32% 28%, #ffb08a 0%, #e8654a 45%, #a83a2c 100%)",
              border: "2px solid rgba(255,255,255,0.85)",
              boxShadow: "0 8px 16px rgba(0,0,0,0.35), 0 0 0 1px rgba(0,0,0,0.15)",
              translate: `-50% calc(-50% - ${(lift * 220).toFixed(1)}px)`,
              rotate: `${p.rotation.toFixed(1)}deg`,
              opacity: interpolate(local, [0, 3, 20, 26], [0, 1, 1, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          />
        );
      })}
    </>
  );
};
