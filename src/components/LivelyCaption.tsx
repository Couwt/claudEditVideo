import { interpolate, random, useCurrentFrame } from "remotion";
import { EDIT_CONFIG } from "../config/editConfig";
import { backOut } from "../config/easing";

type Props = {
  /** Phrase chunks separated by "|". Keep each chunk short (2-5 words). */
  text: string;
  startFrame?: number;
  /** "top" places the caption above the floating card, "bottom" below it. */
  position?: "top" | "bottom";
};

const PALETTE_KEYS = ["white", "orange"] as const;

// A caption that reads as hand-placed rather than machine-generated: each
// phrase chunk gets its own size, a few degrees of rotation, and a
// slightly staggered back.out(1.7) pop-in, cycling between the brand's
// white and orange. Chunks are separated by "|" in the source text so
// each scene controls exactly where a line breaks.
export const LivelyCaption: React.FC<Props> = ({
  text,
  startFrame = 0,
  position = "bottom",
}) => {
  const frame = useCurrentFrame();
  const { white, orange, navyDark } = EDIT_CONFIG.brand;
  const { baseFontSize, groupStaggerFrames } = EDIT_CONFIG.caption;

  const chunks = text.split("|").map((c) => c.trim());
  const local = frame - startFrame;

  const colorFor = (key: (typeof PALETTE_KEYS)[number]) =>
    key === "white" ? white : orange;

  return (
    <div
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
        const sizeMul = 0.82 + random(`size-${seed}`) * 0.5; // 0.82x - 1.32x
        const rotate = (random(`rot-${seed}`) - 0.5) * 8; // -4..4deg
        const shiftX = (random(`x-${seed}`) - 0.5) * 30;
        const colorKey = PALETTE_KEYS[i % PALETTE_KEYS.length];

        const appearAt = i * groupStaggerFrames;
        const local2 = local - appearAt;
        const isVisible = local2 >= 0;
        const pop = interpolate(local2, [0, 16], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: backOut(1.7),
        });

        return (
          <div
            key={i}
            style={{
              fontFamily: EDIT_CONFIG.fontFamily,
              fontWeight: 800,
              fontSize: baseFontSize * sizeMul,
              lineHeight: 1.05,
              color: colorFor(colorKey),
              textAlign: "center",
              transform: `translateX(${shiftX}px) rotate(${rotate}deg) scale(${isVisible ? pop : 0.4})`,
              opacity: isVisible ? 1 : 0,
              textShadow: [
                `0 0 14px ${navyDark}`,
                "0 4px 0 rgba(0,0,0,0.25)",
                "0 6px 18px rgba(0,0,0,0.35)",
              ].join(", "),
              WebkitTextStroke: `1.5px ${navyDark}`,
            }}
          >
            {chunk}
          </div>
        );
      })}
    </div>
  );
};
