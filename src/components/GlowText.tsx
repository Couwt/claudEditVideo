import { interpolate, useCurrentFrame } from "remotion";
import { EDIT_CONFIG } from "../config/editConfig";
import { powerOut } from "../config/easing";

type Props = {
  children: React.ReactNode;
  fontSize: number;
  color?: string;
  glowColor?: string;
  weight?: number;
  startFrame?: number;
  style?: React.CSSProperties;
};

// Centered text with a soft luminous halo that breathes in on entrance --
// the "detalle de luminosidad en las letras" look, reused everywhere text
// needs to feel premium rather than flat.
export const GlowText: React.FC<Props> = ({
  children,
  fontSize,
  color = EDIT_CONFIG.brand.white,
  glowColor = EDIT_CONFIG.brand.orange,
  weight = 800,
  startFrame = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;

  const appear = interpolate(local, [0, 14], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: powerOut(2),
  });
  // glow pulses in a bit stronger right on entrance, then settles
  const glowPulse = interpolate(local, [0, 10, 26], [0, 1.6, 0.9], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        fontFamily: EDIT_CONFIG.fontFamily,
        fontWeight: weight,
        fontSize,
        color,
        textAlign: "center",
        opacity: appear,
        transform: `translateY(${(1 - appear) * 18}px)`,
        textShadow: [
          `0 0 ${18 * glowPulse}px ${glowColor}`,
          `0 0 ${44 * glowPulse}px ${glowColor}66`,
          "0 3px 0 rgba(0,0,0,0.2)",
        ].join(", "),
        ...style,
      }}
    >
      {children}
    </div>
  );
};
