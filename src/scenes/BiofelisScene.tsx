import { AbsoluteFill } from "remotion";
import { GradientBackdrop } from "../components/GradientBackdrop";
import { FloatingPhotoCard } from "../components/FloatingPhotoCard";
import { LivelyCaption } from "../components/LivelyCaption";

// The interesting part of this photo is the label itself -- the brand
// mark and the cat portrait printed on it. Crop into that instead of
// showing the whole bucket + blurry background.
export const BiofelisScene: React.FC<{ durationInFrames: number }> = () => {
  return (
    <AbsoluteFill>
      <GradientBackdrop variant="yellow-purple" angle={130} />
      <FloatingPhotoCard
        src="images/biofelis-package.jpg"
        objectPosition="32% 52%"
        aspectRatio={0.78}
        settleRotationDeg={3}
      />
      <LivelyCaption text="100% natural | hecho con amor 💜" position="bottom" />
    </AbsoluteFill>
  );
};
