import { Interactive, interpolate, random, useCurrentFrame } from "remotion";
import { EDIT_CONFIG } from "../config/editConfig";
import { EASE_BACK_OUT } from "../config/easing";

type Props = {
  /** Phrase chunks separated by "|". Keep each chunk short (2-5 words). */
  text: string;
  name: string;
  startFrame?: number;
  position?: "top" | "bottom";
};

const PALETTE_KEYS = ["white", "orange"] as const;

// A caption that reads as hand-placed rather than machine-generated: each
// phrase chunk gets its own size, a few degrees of rotation, and a
// staggered back-out pop-in, alternating between the brand's white and
// orange. Chunks are split on "|" so each scene controls its line breaks.
export const LivelyCaption: React.FC<Props> = ({
  text,
  name,
  startFrame = 0,
  position = "bottom",
}) => {
  const frame = useCurrentFrame();
  const { white, orange, navyDark } = EDIT_CONFIG.brand;
  const { baseFontSize, groupStaggerFrames } = EDIT_CONFIG.caption;

  const chunks = text.split("|").map((c) => c.trim());

  return (
    <Interactive.Div
      name={name}
      style={{
        position: "absolute",
        left: "6%",
        right: "6%",
        [position === "top" ? "top" : "bottom"]: "8%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 6,
      }}
    >
      {chunks.map((chunk, i) => {
        const seed = `${chunk}-${i}`;
        const appearAt = startFrame + i * groupStaggerFrames;

        return (
          <Interactive.Div
            key={chunk}
            name={`${name} line ${i + 1}`}
            style={{
              fontFamily: EDIT_CONFIG.fontFamily,
              fontWeight: 800,
              // 0.82x - 1.32x, so lines vary in weight of emphasis
              fontSize: baseFontSize * (0.82 + random(`size-${seed}`) * 0.5),
              lineHeight: 1.05,
              color: PALETTE_KEYS[i % PALETTE_KEYS.length] === "white" ? white : orange,
              textAlign: "center",
              WebkitTextStroke: `1.5px ${navyDark}`,
              textShadow: `0 0 14px ${navyDark}, 0 4px 0 rgba(0,0,0,0.25), 0 6px 18px rgba(0,0,0,0.35)`,
              rotate: `${((random(`rot-${seed}`) - 0.5) * 8).toFixed(2)}deg`,
              opacity: interpolate(frame, [appearAt, appearAt + 5], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              scale: interpolate(frame, [appearAt, appearAt + 16], [0.4, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE_BACK_OUT,
                output: "perceptual-scale",
              }),
              translate: `${((random(`x-${seed}`) - 0.5) * 30).toFixed(1)}px 0px`,
            }}
          >
            {chunk}
          </Interactive.Div>
        );
      })}
    </Interactive.Div>
  );
};
