import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GradientBackdrop } from "../components/GradientBackdrop";
import { EDIT_CONFIG } from "../config/editConfig";

export const CTAScene: React.FC<{ durationInFrames: number }> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { yellow, white } = EDIT_CONFIG.brand;
  const pop = spring({ frame, fps, config: { damping: 13, stiffness: 190 } });
  const scale = 0.85 + pop * 0.15;

  return (
    <AbsoluteFill>
      <GradientBackdrop variant="purple-solid" angle={145} />
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${scale})`,
          opacity: Math.min(pop * 1.3, 1),
        }}
      >
        <div
          style={{
            fontFamily: EDIT_CONFIG.fontFamily,
            fontWeight: 900,
            fontSize: 60,
            color: white,
            textAlign: "center",
            transform: "rotate(-1.5deg)",
          }}
        >
          tu gato lo necesita 💜
        </div>
        <div
          style={{
            fontFamily: EDIT_CONFIG.fontFamily,
            fontWeight: 800,
            fontSize: 34,
            color: yellow,
            marginTop: 22,
          }}
        >
          {EDIT_CONFIG.brand.handle}
        </div>
        <div
          style={{
            fontFamily: EDIT_CONFIG.fontFamily,
            fontWeight: 500,
            fontSize: 26,
            color: "#e8e0ff",
            marginTop: 6,
          }}
        >
          {EDIT_CONFIG.brand.website}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
