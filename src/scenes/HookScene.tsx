import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GradientBackdrop } from "../components/GradientBackdrop";
import { EDIT_CONFIG } from "../config/editConfig";

// The fast opening punch: less than a second, big bold text, brand color
// flash. This is what has to stop the scroll.
export const HookScene: React.FC<{ durationInFrames: number }> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { yellow, white } = EDIT_CONFIG.brand;

  const pop = spring({ frame, fps, config: { damping: 9, stiffness: 260, mass: 0.5 } });
  const scale = 0.5 + Math.min(pop, 1.15) * 0.6;

  return (
    <AbsoluteFill>
      <GradientBackdrop variant="purple-solid" angle={140} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            fontFamily: EDIT_CONFIG.fontFamily,
            fontWeight: 900,
            textAlign: "center",
            transform: `scale(${scale}) rotate(-2deg)`,
            lineHeight: 1.05,
          }}
        >
          <div style={{ fontSize: 56, color: white }}>ESPERA...</div>
          <div style={{ fontSize: 84, color: yellow, marginTop: 6 }}>
            🚨 tu gato 🐾
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
