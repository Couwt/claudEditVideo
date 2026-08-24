import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { WoodDeskBackdrop } from "../components/WoodDeskBackdrop";
import { PolaroidPhoto } from "../components/PolaroidPhoto";
import { DocCaption } from "../components/DocCaption";
import { FoodPopParticles } from "../components/FoodPopParticles";
import { EDIT_CONFIG } from "../config/editConfig";

const POP_FRAMES = [16, 36];

// The interesting thing here is the texture of the meat itself -- already
// a tight macro shot, so it stays full-bleed inside the Polaroid.
export const BowlScene: React.FC = () => {
  return (
    <AbsoluteFill name="Scene: bowl">
      <WoodDeskBackdrop />
      <PolaroidPhoto
        name="BARF bowl photo"
        src="images/barf-bowl.jpg"
        objectPosition="center 40%"
        settleRotationDeg={3}
        label="fresco, no relleno"
      />
      <FoodPopParticles
        name="Food pop"
        originXPercent={50}
        originYPercent={48}
        popFrames={POP_FRAMES}
      />
      {POP_FRAMES.map((f) => (
        <Sequence key={f} from={f} durationInFrames={20}>
          <Audio src={staticFile(EDIT_CONFIG.sfx.foodPop)} volume={0.9} />
        </Sequence>
      ))}
      <DocCaption name="Bowl caption" startFrame={16}>
        mira esa textura 😍
      </DocCaption>
    </AbsoluteFill>
  );
};
