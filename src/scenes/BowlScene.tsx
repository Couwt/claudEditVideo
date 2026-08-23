import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { KenBurnsImage } from "../components/KenBurnsImage";
import { Caption } from "../components/Caption";
import { FoodPopParticles } from "../components/FoodPopParticles";
import { EDIT_CONFIG } from "../config/editConfig";

// The one scene with an explicit "food jumps" effect, as requested --
// used once so it reads as an editorial choice, not a running gimmick.
const POP_FRAMES = [18, 46];

export const BowlScene: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0b0b0b" }}>
      <KenBurnsImage
        src="images/barf-bowl.jpg"
        durationInFrames={durationInFrames}
        direction="out"
        objectPosition="center 45%"
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 40%)",
        }}
      />
      <FoodPopParticles originXPercent={50} originYPercent={58} popFrames={POP_FRAMES} />
      {POP_FRAMES.map((f) => (
        <Sequence key={f} from={f} durationInFrames={20}>
          <Audio src={staticFile(EDIT_CONFIG.sfx.foodPop)} volume={0.9} />
        </Sequence>
      ))}
      <Caption text="Ingredientes reales: pescado, pollo y taurina" startFrame={8} />
    </AbsoluteFill>
  );
};
