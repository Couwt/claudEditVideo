import { interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";

type Particle = {
  x: number; // px offset from origin
  delay: number; // frames after scene start
  size: number;
  rotation: number;
};

// A handful of "food chunk" blobs that pop up from a point (the bowl) and
// settle back down, timed to the food-pop SFX bursts. This is the one
// deliberately playful effect in the reel -- used once, not on every clip.
// Sized and outlined to read clearly against the food itself, not blend
// into it.
export const FoodPopParticles: React.FC<{
  originXPercent: number;
  originYPercent: number;
  popFrames: number[];
}> = ({ originXPercent, originYPercent, popFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const particles: Particle[] = popFrames.flatMap((popFrame, burstIndex) =>
    Array.from({ length: 5 }).map((_, i) => {
      const seed = burstIndex * 10 + i;
      return {
        x: (random(`x-${seed}`) - 0.5) * 170,
        delay: popFrame + Math.floor(random(`d-${seed}`) * 3),
        size: 30 + random(`s-${seed}`) * 22,
        rotation: (random(`r-${seed}`) - 0.5) * 180,
      };
    }),
  );

  return (
    <>
      {particles.map((p, i) => {
        const local = frame - p.delay;
        if (local < 0 || local > 26) return null;

        const rise = spring({
          frame: local,
          fps,
          config: { damping: 12, stiffness: 120, mass: 0.6 },
        });
        const height = interpolate(rise, [0, 1], [0, 1]) * (1 - local / 40);
        const yOffset = -Math.sin(Math.min(rise, 1) * Math.PI) * 220 * height;
        const opacity = interpolate(local, [0, 3, 20, 26], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `calc(${originXPercent}% + ${p.x}px)`,
              top: `${originYPercent}%`,
              width: p.size,
              height: p.size,
              borderRadius: "45% 55% 60% 40%",
              background:
                "radial-gradient(circle at 32% 28%, #ffb08a 0%, #e8654a 45%, #a83a2c 100%)",
              border: "2px solid rgba(255,255,255,0.85)",
              transform: `translate(-50%, calc(-50% + ${yOffset}px)) rotate(${p.rotation}deg)`,
              opacity,
              boxShadow:
                "0 8px 16px rgba(0,0,0,0.35), 0 0 0 1px rgba(0,0,0,0.15)",
            }}
          />
        );
      })}
    </>
  );
};
