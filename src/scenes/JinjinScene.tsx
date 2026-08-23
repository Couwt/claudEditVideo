import { AbsoluteFill } from "remotion";
import { WoodDeskBackdrop } from "../components/WoodDeskBackdrop";
import { PolaroidPhoto } from "../components/PolaroidPhoto";
import { DocCaption } from "../components/DocCaption";

// The interesting thing here is already the point of the shot -- those
// blue eyes. Tight portrait crop, no background distraction to compete
// with the "elegant" feel the photo already has.
export const JinjinScene: React.FC<{ durationInFrames: number }> = () => {
  return (
    <AbsoluteFill>
      <WoodDeskBackdrop />
      <PolaroidPhoto
        src="images/jinjin.jpg"
        objectPosition="60% 30%"
        settleRotationDeg={-3}
        label="Jinjin"
      />
      <DocCaption startFrame={16}>nutrición premium, gatos felices 😻</DocCaption>
    </AbsoluteFill>
  );
};
