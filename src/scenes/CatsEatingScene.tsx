import { AbsoluteFill } from "remotion";
import { WoodDeskBackdrop } from "../components/WoodDeskBackdrop";
import { PolaroidPhoto } from "../components/PolaroidPhoto";
import { DocCaption } from "../components/DocCaption";

// The interesting thing in this photo is the action -- three cats mid-meal.
// Crop tight on the eating action instead of the empty room around it.
export const CatsEatingScene: React.FC = () => {
  return (
    <AbsoluteFill name="Scene: cats eating">
      <WoodDeskBackdrop />
      <PolaroidPhoto
        name="Cats eating photo"
        src="images/cats-eating.jpg"
        objectPosition="30% 62%"
        settleRotationDeg={-4}
        label="comida real"
      />
      <DocCaption name="Cats eating caption" startFrame={16}>
        esto es comer de verdad 🐟
      </DocCaption>
    </AbsoluteFill>
  );
};
