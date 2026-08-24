import { AbsoluteFill } from "remotion";
import { WoodDeskBackdrop } from "../components/WoodDeskBackdrop";
import { PolaroidPhoto } from "../components/PolaroidPhoto";
import { DocCaption } from "../components/DocCaption";

// The interesting thing in this photo is Pao's expression -- crop in on
// the face rather than the garage background around him.
export const PaoScene: React.FC = () => {
  return (
    <AbsoluteFill name="Scene: Pao">
      <WoodDeskBackdrop />
      <PolaroidPhoto
        name="Pao photo"
        src="images/pao.jpg"
        objectPosition="center 22%"
        settleRotationDeg={4}
        label="Pao"
      />
      <DocCaption name="Pao caption" startFrame={16}>
        hasta los más pequeños lo aman 🐾
      </DocCaption>
    </AbsoluteFill>
  );
};
