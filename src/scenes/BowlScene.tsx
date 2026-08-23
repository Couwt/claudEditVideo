import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { GradientBackdrop } from "../components/GradientBackdrop";
import { FloatingPhotoCard } from "../components/FloatingPhotoCard";
import { LivelyCaption } from "../components/LivelyCaption";
import { FoodPopParticles } from "../components/FoodPopParticles";
import { EDIT_CONFIG } from "../config/editConfig";

const POP_FRAMES = [10, 30];

// The interesting thing here is the texture of the meat itself -- already
// a tight macro shot, so we keep it full-bleed inside the card without
// cropping away the detail.
export const BowlScene: React.FC<{ durationInFrames: number }> = () => {
  return (
    <AbsoluteFill>
      <GradientBackdrop variant="purple-solid" angle={110} />
      <FloatingPhotoCard
        src="images/barf-bowl.jpg"
        objectPosition="center 40%"
        aspectRatio={0.85}
        settleRotationDeg={-2.5}
      />
      <FoodPopParticles originXPercent={50} originYPercent={48} popFrames={POP_FRAMES} />
      {POP_FRAMES.map((f) => (
        <Sequence key={f} from={f} durationInFrames={20}>
          <Audio src={staticFile(EDIT_CONFIG.sfx.foodPop)} volume={0.9} />
        </Sequence>
      ))}
      <LivelyCaption text="ingredientes reales ✅ | nada de relleno" position="bottom" />
    </AbsoluteFill>
  );
};
