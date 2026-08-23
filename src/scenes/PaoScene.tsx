import { AbsoluteFill } from "remotion";
import { WoodDeskBackdrop } from "../components/WoodDeskBackdrop";
import { PolaroidPhoto } from "../components/PolaroidPhoto";
import { DocCaption } from "../components/DocCaption";

// The interesting thing in this photo is Pao's expression -- crop in on
// the face/eyes rather than the garage background around him.
export const PaoScene: React.FC<{ durationInFrames: number }> = () => {
  return (
    <AbsoluteFill>
      <WoodDeskBackdrop />
      <PolaroidPhoto
        src="images/pao.jpg"
        objectPosition="center 22%"
        settleRotationDeg={4}
        label="Pao"
      />
      <DocCaption startFrame={16}>hasta los más pequeños lo aman 🐾</DocCaption>
    </AbsoluteFill>
  );
};
