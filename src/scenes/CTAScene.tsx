import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { GradientBackdrop } from "../components/GradientBackdrop";
import { EDIT_CONFIG } from "../config/editConfig";
import { backOut } from "../config/easing";

export const CTAScene: React.FC<{ durationInFrames: number }> = () => {
  const frame = useCurrentFrame();
  const { orange, white } = EDIT_CONFIG.brand;
  const pop = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: backOut(1.6),
  });
  const scale = 0.85 + pop * 0.15;

  return (
    <AbsoluteFill>
      <GradientBackdrop variant="navy-solid" angle={145} />
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${scale})`,
          opacity: Math.min(pop * 1.3, 1),
        }}
      >
        <div
          style={{
            fontFamily: EDIT_CONFIG.fontFamily,
            fontWeight: 900,
            fontSize: 60,
            color: white,
            textAlign: "center",
            transform: "rotate(-1.5deg)",
          }}
        >
          tu gato lo necesita 💜
        </div>
        <div
          style={{
            fontFamily: EDIT_CONFIG.fontFamily,
            fontWeight: 800,
            fontSize: 34,
            color: orange,
            marginTop: 22,
          }}
        >
          {EDIT_CONFIG.brand.handle}
        </div>
        <div
          style={{
            fontFamily: EDIT_CONFIG.fontFamily,
            fontWeight: 500,
            fontSize: 26,
            color: "#e0ddf5",
            marginTop: 6,
          }}
        >
          {EDIT_CONFIG.brand.website}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
