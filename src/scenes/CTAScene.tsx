import { AbsoluteFill, Interactive, interpolate, useCurrentFrame } from "remotion";
import { GradientBackdrop } from "../components/GradientBackdrop";
import { EDIT_CONFIG } from "../config/editConfig";
import { EASE_BACK_OUT } from "../config/easing";

export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { orange, white } = EDIT_CONFIG.brand;

  return (
    <AbsoluteFill name="Scene: CTA">
      <GradientBackdrop variant="navy-solid" angle={145} />
      <AbsoluteFill
        name="CTA stack"
        style={{
          alignItems: "center",
          justifyContent: "center",
          opacity: interpolate(frame, [0, 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [0, 20], [0.85, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_BACK_OUT,
            output: "perceptual-scale",
          }),
        }}
      >
        <Interactive.Div
          name="CTA headline"
          style={{
            fontFamily: EDIT_CONFIG.fontFamily,
            fontWeight: 900,
            fontSize: 60,
            color: white,
            textAlign: "center",
            rotate: "-1.5deg",
          }}
        >
          tu gato lo necesita 💜
        </Interactive.Div>
        <Interactive.Div
          name="CTA handle"
          style={{
            fontFamily: EDIT_CONFIG.fontFamily,
            fontWeight: 800,
            fontSize: 34,
            color: orange,
            marginTop: 22,
          }}
        >
          @puralegriapetsfood
        </Interactive.Div>
        <Interactive.Div
          name="CTA website"
          style={{
            fontFamily: EDIT_CONFIG.fontFamily,
            fontWeight: 500,
            fontSize: 26,
            color: "#e0ddf5",
            marginTop: 6,
          }}
        >
          puralegriapets.com
        </Interactive.Div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
