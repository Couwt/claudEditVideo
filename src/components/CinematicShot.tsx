import {
  AbsoluteFill,
  CanvasImage,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { EDIT_CONFIG } from "../config/editConfig";
import { EASE_IN_OUT } from "../config/easing";

export type CameraMove =
  | "push-in"
  | "pull-out"
  | "pan-left"
  | "pan-right"
  | "drift-up";

type Props = {
  src: string;
  name: string;
  durationInFrames: number;
  move?: CameraMove;
  /** How far the move travels. 1 = the default distance for that move. */
  intensity?: number;
  /** Which part of the photo stays framed, e.g. "50% 30%". */
  focus?: string;
  /** 0 = untouched, 1 = full cinematic darkening. */
  grade?: number;
  /**
   * How tight the framing starts. 1.12 is a normal shot; push it to 1.5+
   * for a macro detail. Lets the same photograph read as two different
   * shots (a wide and a detail) rather than a repeat.
   */
  baseScale?: number;
};

// A photograph filling the entire frame, with the camera always moving
// across it. This is the whole visual language of the piece: no cards, no
// borders, no decorative background -- the image *is* the frame, and it
// never sits still.
export const CinematicShot: React.FC<Props> = ({
  src,
  name,
  durationInFrames,
  move = "push-in",
  intensity = 1,
  focus = "50% 50%",
  grade = 1,
  baseScale,
}) => {
  const frame = useCurrentFrame();
  const { colorGrade } = EDIT_CONFIG;
  const end = durationInFrames;
  const b = baseScale;

  // Every move starts already overscanned, so panning never reveals an edge.
  const zoom: Record<CameraMove, [number, number]> = {
    "push-in": [b ?? 1.12, (b ?? 1.12) + 0.2 * intensity],
    "pull-out": [(b ?? 1.14) + 0.2 * intensity, b ?? 1.14],
    "pan-left": [b ?? 1.28, b ?? 1.28],
    "pan-right": [b ?? 1.28, b ?? 1.28],
    "drift-up": [b ?? 1.16, (b ?? 1.16) + 0.12 * intensity],
  };

  const travel: Record<CameraMove, [string, string]> = {
    "push-in": ["0px 0px", "0px 0px"],
    "pull-out": ["0px 0px", "0px 0px"],
    "pan-left": [`${70 * intensity}px 0px`, `${-70 * intensity}px 0px`],
    "pan-right": [`${-70 * intensity}px 0px`, `${70 * intensity}px 0px`],
    "drift-up": ["0px 40px", `0px ${-40 * intensity}px`],
  };

  return (
    <AbsoluteFill name={name} style={{ backgroundColor: "#000" }}>
      <AbsoluteFill
        name={`${name} camera`}
        style={{
          scale: interpolate(frame, [0, end], zoom[move], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_IN_OUT,
            output: "perceptual-scale",
          }),
          translate: interpolate(frame, [0, end], travel[move], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_IN_OUT,
          }),
        }}
      >
        <CanvasImage
          src={staticFile(src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: focus,
            filter: `contrast(${1 + 0.16 * grade}) saturate(${colorGrade.saturate}) brightness(${1 - 0.14 * grade})`,
          }}
        />
      </AbsoluteFill>

      {/* vignette + bottom scrim so overlaid text always reads */}
      <Interactive.Div
        name={`${name} vignette`}
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at center, transparent 38%, rgba(0,0,0,${0.62 * grade}) 100%)`,
        }}
      />
      <Interactive.Div
        name={`${name} scrim`}
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(to top, rgba(0,0,0,${0.78 * grade}) 0%, transparent 42%, transparent 62%, rgba(0,0,0,${0.5 * grade}) 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};
