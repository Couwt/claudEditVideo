import { AbsoluteFill } from "remotion";
import { CinematicShot, type CameraMove } from "../components/CinematicShot";
import { OverlayText } from "../components/OverlayText";

export type ShotLine = {
  text: string;
  startFrame?: number;
  variant?: "narration" | "statement";
  anchor?: "top" | "center" | "bottom";
  color?: string;
  fontSize?: number;
};

export type ShotSpec = {
  key: string;
  src: string;
  durationInFrames: number;
  move?: CameraMove;
  intensity?: number;
  focus?: string;
  grade?: number;
  baseScale?: number;
  lines?: ShotLine[];
};

// One beat of the edit: a full-frame photograph under a moving camera,
// with its narration laid on top.
export const Shot: React.FC<{ spec: ShotSpec }> = ({ spec }) => {
  return (
    <AbsoluteFill name={`Shot: ${spec.key}`}>
      <CinematicShot
        name={spec.key}
        src={spec.src}
        durationInFrames={spec.durationInFrames}
        move={spec.move}
        intensity={spec.intensity}
        focus={spec.focus}
        grade={spec.grade}
        baseScale={spec.baseScale}
      />
      {spec.lines?.map((line, i) => (
        <OverlayText
          key={line.text}
          name={`${spec.key} line ${i + 1}`}
          startFrame={line.startFrame ?? 8}
          variant={line.variant}
          anchor={line.anchor}
          color={line.color}
          fontSize={line.fontSize}
        >
          {line.text}
        </OverlayText>
      ))}
    </AbsoluteFill>
  );
};
