import { AbsoluteFill } from "remotion";
import { GradientBackdrop } from "../components/GradientBackdrop";
import { FloatingPhotoCard } from "../components/FloatingPhotoCard";
import { LivelyCaption } from "../components/LivelyCaption";

// The interesting thing in this photo is the action -- three cats mid-meal.
// Crop tight on the eating action (bottom-left third) instead of showing
// the whole empty room.
export const CatsEatingScene: React.FC<{ durationInFrames: number }> = () => {
  return (
    <AbsoluteFill>
      <GradientBackdrop variant="purple-yellow" angle={125} />
      <FloatingPhotoCard
        src="images/cats-eating.jpg"
        objectPosition="30% 62%"
        aspectRatio={0.82}
        settleRotationDeg={-3}
      />
      <LivelyCaption text="esto es | comer de verdad 🐟" position="bottom" />
    </AbsoluteFill>
  );
};
