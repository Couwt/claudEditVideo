import { Interactive, interpolate, useCurrentFrame } from "remotion";
import { EDIT_CONFIG } from "../config/editConfig";
import { EASE_OUT } from "../config/easing";

type Props = {
  children: React.ReactNode;
  name: string;
  fontSize: number;
  color?: string;
  glowColor?: string;
  weight?: number;
  startFrame?: number;
};

// Centered text with a soft luminous halo that swells on entrance then
// settles -- the "detalle de luminosidad en las letras" look, reused
// wherever text needs to feel premium rather than flat.
export const GlowText: React.FC<Props> = ({
  children,
  name,
  fontSize,
  color = EDIT_CONFIG.brand.white,
  glowColor = EDIT_CONFIG.brand.orange,
  weight = 800,
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const glow = interpolate(
    frame,
    [startFrame, startFrame + 10, startFrame + 26],
    [0, 28, 16],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <Interactive.Div
      name={name}
      style={{
        fontFamily: EDIT_CONFIG.fontFamily,
        fontWeight: weight,
        fontSize,
        color,
        textAlign: "center",
        textShadow: `0 0 ${glow}px ${glowColor}, 0 0 ${glow * 2.5}px ${glowColor}66, 0 3px 0 rgba(0,0,0,0.2)`,
        opacity: interpolate(frame, [startFrame, startFrame + 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT,
        }),
        translate: interpolate(
          frame,
          [startFrame, startFrame + 14],
          ["0px 18px", "0px 0px"],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT,
          },
        ),
      }}
    >
      {children}
    </Interactive.Div>
  );
};
