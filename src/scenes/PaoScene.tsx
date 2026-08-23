import { AbsoluteFill } from "remotion";
import { KenBurnsImage } from "../components/KenBurnsImage";
import { Caption } from "../components/Caption";

export const PaoScene: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0b0b" }}>
      <KenBurnsImage
        src="images/pao.jpg"
        durationInFrames={durationInFrames}
        direction="in"
        objectPosition="center 35%"
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 40%)",
        }}
      />
      <Caption text="Hasta los más pequeños lo disfrutan" startFrame={10} />
    </AbsoluteFill>
  );
};
