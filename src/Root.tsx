import "./index.css";
import { Composition } from "remotion";
import { PuraAlegriaReel } from "./compositions/PuraAlegriaReel";
import { EDIT_CONFIG, TOTAL_DURATION_FRAMES } from "./config/editConfig";
// Side-effect import: awaits the self-hosted font loads before render.
import "./config/fonts";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PuraAlegriaReel"
        component={PuraAlegriaReel}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={EDIT_CONFIG.fps}
        width={EDIT_CONFIG.width}
        height={EDIT_CONFIG.height}
      />
    </>
  );
};
