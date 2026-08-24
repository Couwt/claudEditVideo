import { AbsoluteFill, Interactive, interpolate, useCurrentFrame } from "remotion";
import { CinematicShot } from "../components/CinematicShot";
import { OverlayText } from "../components/OverlayText";
import { EDIT_CONFIG } from "../config/editConfig";
import { EASE_OUT } from "../config/easing";

// The close. Still a photograph under a moving camera -- the handle sits
// over the image like everything else, never on a blank slide.
//
// The label is dense with printed type, so the closing lines stay in the
// plain surface below it rather than centred over the artwork.
export const CTAShot: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { orange } = EDIT_CONFIG.brand;

  return (
    <AbsoluteFill name="Shot: CTA">
      <CinematicShot
        name="cta"
        src="images/biofelis-package.jpg"
        durationInFrames={durationInFrames}
        // pulls back rather than pushing in, so it does not repeat the
        // product beat's move on the same photograph
        move="pull-out"
        intensity={1.3}
        baseScale={1.22}
        focus="46% 44%"
        grade={1.3}
      />
      <OverlayText name="CTA line" anchor="bottom" startFrame={8} fontSize={48}>
        No es solo comida.
        <br />
        Es bienestar y respeto.
      </OverlayText>
      <Interactive.Div
        name="CTA handle"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: "6%",
          textAlign: "center",
          fontFamily: EDIT_CONFIG.fontFamily,
          fontWeight: 800,
          fontSize: 32,
          color: orange,
          textShadow: "0 3px 18px rgba(0,0,0,0.9)",
          opacity: interpolate(frame, [34, 48], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT,
          }),
        }}
      >
        @puralegriapetsfood
      </Interactive.Div>
    </AbsoluteFill>
  );
};
