import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { WoodDeskBackdrop } from "../components/WoodDeskBackdrop";
import { PolaroidPhoto } from "../components/PolaroidPhoto";
import { DocCaption } from "../components/DocCaption";
import { FoodPopParticles } from "../components/FoodPopParticles";
import { EDIT_CONFIG } from "../config/editConfig";

const POP_FRAMES = [16, 36];

// The interesting thing here is the texture of the meat itself -- already
// a tight macro shot, so we keep it full-bleed inside the Polaroid without
// cropping away the detail.
export const BowlScene: React.FC<{ durationInFrames: number }> = () => {
  return (
    <AbsoluteFill>
      <WoodDeskBackdrop />
      <PolaroidPhoto
        src="images/barf-bowl.jpg"
        objectPosition="center 40%"
        settleRotationDeg={3}
        label="fresco, no relleno"
      />
      <FoodPopParticles originXPercent={50} originYPercent={48} popFrames={POP_FRAMES} />
      {POP_FRAMES.map((f) => (
        <Sequence key={f} from={f} durationInFrames={20}>
          <Audio src={staticFile(EDIT_CONFIG.sfx.foodPop)} volume={0.9} />
        </Sequence>
      ))}
      <DocCaption startFrame={16}>mira esa textura 😍</DocCaption>
    </AbsoluteFill>
  );
};
