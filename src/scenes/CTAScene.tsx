import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { KenBurnsImage } from "../components/KenBurnsImage";
import { EDIT_CONFIG } from "../config/editConfig";

export const CTAScene: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { brand } = EDIT_CONFIG;
  const textIn = spring({ frame: frame - 6, fps, config: { damping: 200 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0b0b" }}>
      <KenBurnsImage
        src="images/biofelis-package.jpg"
        durationInFrames={durationInFrames}
        direction="in"
      />
      <AbsoluteFill
        style={{ backgroundColor: "rgba(0,0,0,0.55)" }}
      />
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          opacity: textIn,
          transform: `translateY(${(1 - textIn) * 16}px)`,
        }}
      >
        <div
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontWeight: 900,
            fontSize: 58,
            color: "#ffffff",
            textAlign: "center",
          }}
        >
          Pur<span style={{ color: brand.highlight }}>A</span>legría Pets
        </div>
        <div
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontWeight: 600,
            fontSize: 32,
            color: brand.highlight,
            marginTop: 14,
          }}
        >
          {brand.handle}
        </div>
        <div
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontWeight: 400,
            fontSize: 26,
            color: "#e8e8e8",
            marginTop: 6,
          }}
        >
          {brand.website}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
