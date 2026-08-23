import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { EDIT_CONFIG } from "../config/editConfig";

type Props = {
  text: string;
  startFrame?: number;
};

// Word-by-word highlighted caption. This is the "script" the user reads
// aloud when they record their voiceover in CapCut afterwards, so each
// word should already be legible and timed to a natural speaking pace.
export const Caption: React.FC<Props> = ({ text, startFrame = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { fontSize, wordStaggerFrames } = EDIT_CONFIG.caption;
  const { highlight } = EDIT_CONFIG.brand;

  const words = text.split(" ");
  const localFrame = frame - startFrame;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: "12%",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "0 18px",
        padding: "0 60px",
        fontFamily:
          "Inter, system-ui, -apple-system, Segoe UI, sans-serif",
        fontWeight: 800,
        fontSize,
        textAlign: "center",
        textShadow: "0 4px 18px rgba(0,0,0,0.45)",
      }}
    >
      {words.map((word, i) => {
        const wordAppearsAt = i * wordStaggerFrames;
        const appear = spring({
          frame: localFrame - wordAppearsAt,
          fps,
          config: { damping: 200, stiffness: 260 },
        });
        const isRevealed = localFrame >= wordAppearsAt;

        return (
          <span
            key={i}
            style={{
              opacity: isRevealed ? 1 : 0,
              transform: `translateY(${(1 - appear) * 14}px)`,
              color: isRevealed ? highlight : "#ffffff",
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
