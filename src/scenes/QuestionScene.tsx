import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GradientBackdrop } from "../components/GradientBackdrop";
import { EDIT_CONFIG } from "../config/editConfig";

export const QuestionScene: React.FC<{ durationInFrames: number }> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { purpleDark } = EDIT_CONFIG.brand;

  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 200 } });

  return (
    <AbsoluteFill>
      <GradientBackdrop variant="yellow-solid" angle={110} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            fontFamily: EDIT_CONFIG.fontFamily,
            fontWeight: 800,
            fontSize: 60,
            textAlign: "center",
            color: purpleDark,
            padding: "0 90px",
            lineHeight: 1.15,
            transform: `scale(${0.85 + pop * 0.15}) rotate(1.5deg)`,
            opacity: Math.min(pop * 1.3, 1),
          }}
        >
          ¿sabes qué come <br /> tu gato de verdad? 😿
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
