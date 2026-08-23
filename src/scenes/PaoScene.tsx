import { AbsoluteFill } from "remotion";
import { GradientBackdrop } from "../components/GradientBackdrop";
import { FloatingPhotoCard } from "../components/FloatingPhotoCard";
import { LivelyCaption } from "../components/LivelyCaption";

// The interesting thing in this photo is Pao's expression -- crop in on
// the face/eyes rather than the garage background around him.
export const PaoScene: React.FC<{ durationInFrames: number }> = () => {
  return (
    <AbsoluteFill>
      <GradientBackdrop variant="yellow-solid" angle={100} />
      <FloatingPhotoCard
        src="images/pao.jpg"
        objectPosition="center 22%"
        aspectRatio={0.78}
        settleRotationDeg={2.5}
      />
      <LivelyCaption text="hasta los más | chiquitos lo aman 🐾😻" position="bottom" />
    </AbsoluteFill>
  );
};
