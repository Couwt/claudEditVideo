import {
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { EDIT_CONFIG } from "../config/editConfig";

type Props = {
  src: string;
  objectPosition?: string;
  widthPercent?: number; // of the frame width
  aspectRatio?: number; // width / height
  settleRotationDeg?: number;
  entranceDelay?: number;
};

// The "floating product" treatment from the reference style: a photo in a
// clean rounded card, dropping/settling into place with a tiny bit of
// residual rotation -- instead of a full-bleed Ken Burns background.
export const FloatingPhotoCard: React.FC<Props> = ({
  src,
  objectPosition = "center",
  widthPercent = 74,
  aspectRatio = 0.8,
  settleRotationDeg = -3,
  entranceDelay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { colorGrade } = EDIT_CONFIG;

  const local = frame - entranceDelay;
  const entrance = spring({
    frame: local,
    fps,
    config: { damping: 14, mass: 0.7, stiffness: 120 },
  });

  const scale = interpolate(entrance, [0, 1], [0.8, 1]);
  const rotation = interpolate(entrance, [0, 1], [settleRotationDeg * 4, settleRotationDeg]);
  // gentle continuous wobble once settled
  const wobble = Math.sin((frame + entranceDelay) / 22) * 1.4;
  const opacity = interpolate(local, [0, 8], [0, 1], {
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
        aspectRatio: String(aspectRatio),
        transform: `translate(-50%, -50%) scale(${scale}) rotate(${rotation + wobble}deg)`,
        opacity,
        borderRadius: 28,
        overflow: "hidden",
        border: "6px solid #ffffff",
        boxShadow: "0 30px 60px rgba(20,10,60,0.35), 0 8px 20px rgba(0,0,0,0.25)",
      }}
    >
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
  );
};
