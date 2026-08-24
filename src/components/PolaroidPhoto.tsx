import {
  AbsoluteFill,
  CanvasImage,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { EDIT_CONFIG } from "../config/editConfig";
import { EASE_BACK_OUT } from "../config/easing";

type Props = {
  src: string;
  name: string;
  objectPosition?: string;
  widthPercent?: number;
  settleRotationDeg?: number;
  entranceDelay?: number;
  /** optional handwritten-style caption on the Polaroid's bottom strip */
  label?: string;
};

// A real photo presented as a Polaroid print dropped onto the wood desk --
// thick white borders (heavier at the bottom, like a real print), landing
// with a back-out overshoot instead of a clinical fade.
//
// Centring is done by the flex parent rather than a `-50%` translate, so
// the animated `translate` stays a plain px value that Remotion can
// interpolate (and the Studio can edit).
export const PolaroidPhoto: React.FC<Props> = ({
  src,
  name,
  objectPosition = "center",
  widthPercent = 70,
  settleRotationDeg = -4,
  entranceDelay = 0,
  label,
}) => {
  const frame = useCurrentFrame();
  const { colorGrade, desk } = EDIT_CONFIG;
  const from = entranceDelay;
  const to = entranceDelay + 22;

  return (
    <AbsoluteFill
      name={`${name} stage`}
      style={{ alignItems: "center", justifyContent: "center" }}
    >
      <Interactive.Div
        name={name}
        style={{
          width: `${widthPercent}%`,
          background: desk.polaroidWhite,
          padding: "20px 20px 64px 20px",
          borderRadius: 4,
          boxShadow: "0 34px 60px rgba(0,0,0,0.5)",
          translate: interpolate(frame, [from, to], ["0px -140px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_BACK_OUT,
          }),
          scale: interpolate(frame, [from, to], [0.85, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_BACK_OUT,
            output: "perceptual-scale",
          }),
          rotate: interpolate(
            frame,
            [from, to],
            [`${settleRotationDeg * 3}deg`, `${settleRotationDeg}deg`],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_BACK_OUT },
          ),
          opacity: interpolate(frame, [from, from + 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div style={{ width: "100%", aspectRatio: "1", overflow: "hidden" }}>
          <CanvasImage
            src={staticFile(src)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition,
              filter: `contrast(${colorGrade.contrast}) saturate(${colorGrade.saturate}) brightness(${colorGrade.brightness})`,
            }}
          />
        </div>
        {label ? (
          <Interactive.Div
            name={`${name} label`}
            style={{
              position: "absolute",
              bottom: 14,
              left: 0,
              right: 0,
              textAlign: "center",
              fontFamily: EDIT_CONFIG.serifFontFamily,
              fontStyle: "italic",
              fontSize: 26,
              color: "#3a3226",
            }}
          >
            {label}
          </Interactive.Div>
        ) : null}
      </Interactive.Div>
    </AbsoluteFill>
  );
};
