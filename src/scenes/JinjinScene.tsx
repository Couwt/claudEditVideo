import { AbsoluteFill } from "remotion";
import { GradientBackdrop } from "../components/GradientBackdrop";
import { FloatingPhotoCard } from "../components/FloatingPhotoCard";
import { LivelyCaption } from "../components/LivelyCaption";

// The interesting thing here is already the point of the shot -- those
// blue eyes. Tight portrait crop, no background distraction to compete
// with the "elegant" feel the photo already has.
export const JinjinScene: React.FC<{ durationInFrames: number }> = () => {
  return (
    <AbsoluteFill>
      <GradientBackdrop variant="purple-yellow" angle={135} />
      <FloatingPhotoCard
        src="images/jinjin.jpg"
        objectPosition="60% 30%"
        aspectRatio={0.9}
        settleRotationDeg={-2.5}
      />
      <LivelyCaption text="nutrición premium | gatos felices 😻✨" position="bottom" />
    </AbsoluteFill>
  );
};
