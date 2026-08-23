import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { EDIT_CONFIG } from "../config/editConfig";
import { backOut } from "../config/easing";

type Props = {
  src: string;
  objectPosition?: string;
  widthPercent?: number;
  settleRotationDeg?: number;
  entranceDelay?: number;
  /** optional handwritten-style caption printed on the Polaroid's bottom strip */
  label?: string;
};

// A real photo presented as a Polaroid print dropped onto the wood desk --
// thick white borders (heavier at the bottom, like a real Polaroid), a
// slight settle rotation, landing with a GSAP back.out(1.4) overshoot
// instead of a clinical fade.
export const PolaroidPhoto: React.FC<Props> = ({
  src,
  objectPosition = "center",
  widthPercent = 70,
  settleRotationDeg = -4,
  entranceDelay = 0,
  label,
}) => {
  const frame = useCurrentFrame();
  const { colorGrade, desk } = EDIT_CONFIG;

  const local = frame - entranceDelay;
  const entrance = interpolate(local, [0, 22], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: backOut(1.5),
  });

  const dropY = interpolate(entrance, [0, 1], [-140, 0]);
  const scale = interpolate(entrance, [0, 1], [0.85, 1]);
  const rotation = interpolate(entrance, [0, 1], [settleRotationDeg * 3, settleRotationDeg]);
  const wobble = Math.sin((frame + entranceDelay) / 30) * 0.8;
  const opacity = interpolate(local, [0, 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: `${widthPercent}%`,
        transform: `translate(-50%, calc(-50% + ${dropY}px)) scale(${scale}) rotate(${rotation + wobble}deg)`,
        opacity,
        background: desk.polaroidWhite,
        padding: "20px 20px 64px 20px",
        borderRadius: 4,
        boxShadow: "0 34px 60px rgba(0,0,0,0.5)",
      }}
    >
      <div style={{ width: "100%", aspectRatio: "1", overflow: "hidden" }}>
        <Img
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
      {label && (
        <div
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
        </div>
      )}
    </div>
  );
};
