import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { KenBurnsImage } from "../components/KenBurnsImage";
import { EDIT_CONFIG } from "../config/editConfig";

export const IntroScene: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { brand } = EDIT_CONFIG;

  const logoIn = spring({ frame, fps, config: { damping: 200 } });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0b0b" }}>
      <KenBurnsImage
        src="images/biofelis-package.jpg"
        durationInFrames={durationInFrames}
        direction="in"
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.05) 35%, rgba(0,0,0,0.05) 65%, rgba(0,0,0,0.6) 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "flex-start",
          paddingTop: 140,
          opacity: logoIn,
          transform: `translateY(${(1 - logoIn) * -20}px)`,
        }}
      >
        <div
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontWeight: 900,
            fontSize: 68,
            color: "#ffffff",
            letterSpacing: -1,
          }}
        >
          Pur<span style={{ color: brand.highlight }}>A</span>legría
        </div>
        <div
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontWeight: 500,
            fontSize: 30,
            color: "#e8e8e8",
            marginTop: 4,
          }}
        >
          amor y nutrición en cada tazón
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
