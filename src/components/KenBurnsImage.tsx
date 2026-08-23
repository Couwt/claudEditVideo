import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { EDIT_CONFIG } from "../config/editConfig";

type Direction = "in" | "out" | "pan-left" | "pan-right";

type Props = {
  src: string;
  durationInFrames: number;
  direction?: Direction;
  objectPosition?: string;
};

// A single still photo with a subtle, editorial Ken Burns move.
// Direction is deliberately restrained: this is the "punch-in" from the
// brief, not a dramatic zoom.
export const KenBurnsImage: React.FC<Props> = ({
  src,
  durationInFrames,
  direction = "in",
  objectPosition = "center",
}) => {
  const frame = useCurrentFrame();
  const { zoom, colorGrade } = EDIT_CONFIG;
  const progress = interpolate(frame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale =
    direction === "out"
      ? interpolate(progress, [0, 1], [zoom.max, zoom.min])
      : interpolate(progress, [0, 1], [zoom.min, zoom.max]);

  const panX =
    direction === "pan-left"
      ? interpolate(progress, [0, 1], [zoom.panPx, -zoom.panPx])
      : direction === "pan-right"
        ? interpolate(progress, [0, 1], [-zoom.panPx, zoom.panPx])
        : 0;

  return (
    <div style={{ width: "100%", height: "100%", overflow: "hidden" }}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition,
          transform: `scale(${scale}) translateX(${panX}px)`,
          filter: `contrast(${colorGrade.contrast}) saturate(${colorGrade.saturate}) brightness(${colorGrade.brightness})`,
        }}
      />
    </div>
  );
};
