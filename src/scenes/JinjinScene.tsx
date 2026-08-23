import { AbsoluteFill } from "remotion";
import { KenBurnsImage } from "../components/KenBurnsImage";
import { Caption } from "../components/Caption";

export const JinjinScene: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0b0b" }}>
      <KenBurnsImage
        src="images/jinjin.jpg"
        durationInFrames={durationInFrames}
        direction="pan-left"
        objectPosition="center 30%"
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 40%)",
        }}
      />
      <Caption text="Nutrición premium para gatos exigentes" startFrame={10} />
    </AbsoluteFill>
  );
};
