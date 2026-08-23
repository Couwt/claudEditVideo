import { AbsoluteFill } from "remotion";
import { WoodDeskBackdrop } from "../components/WoodDeskBackdrop";
import { PolaroidPhoto } from "../components/PolaroidPhoto";
import { DocCaption } from "../components/DocCaption";

// The interesting thing in this photo is the action -- three cats mid-meal.
// Crop tight on the eating action (bottom-left third) instead of showing
// the whole empty room.
export const CatsEatingScene: React.FC<{ durationInFrames: number }> = () => {
  return (
    <AbsoluteFill>
      <WoodDeskBackdrop />
      <PolaroidPhoto
        src="images/cats-eating.jpg"
        objectPosition="30% 62%"
        settleRotationDeg={-4}
        label="comida real"
      />
      <DocCaption startFrame={16}>esto es comer de verdad 🐟</DocCaption>
    </AbsoluteFill>
  );
};
