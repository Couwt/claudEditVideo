import { AbsoluteFill } from "remotion";
import { WoodDeskBackdrop } from "../components/WoodDeskBackdrop";
import { PolaroidPhoto } from "../components/PolaroidPhoto";
import { DocCaption } from "../components/DocCaption";

// The interesting thing here is already the point of the shot -- those
// blue eyes. Tight portrait crop, nothing in the background competing
// with the elegance the photo already has.
export const JinjinScene: React.FC = () => {
  return (
    <AbsoluteFill name="Scene: Jinjin">
      <WoodDeskBackdrop />
      <PolaroidPhoto
        name="Jinjin photo"
        src="images/jinjin.jpg"
        objectPosition="60% 30%"
        settleRotationDeg={-3}
        label="Jinjin"
      />
      <DocCaption name="Jinjin caption" startFrame={16}>
        nutrición premium, gatos felices 😻
      </DocCaption>
    </AbsoluteFill>
  );
};
