import { Audio, Sequence, staticFile } from "remotion";
import { EDIT_CONFIG } from "../config/editConfig";
import { IntroScene } from "../scenes/IntroScene";
import { CatsEatingScene } from "../scenes/CatsEatingScene";
import { BowlScene } from "../scenes/BowlScene";
import { PaoScene } from "../scenes/PaoScene";
import { JinjinScene } from "../scenes/JinjinScene";
import { CTAScene } from "../scenes/CTAScene";

const { scenes, sfx } = EDIT_CONFIG;

// Scene order + a short whoosh under every cut. The cut itself stays a
// hard cut (per the brief: the transition is the cut, not a wipe/fade) --
// the whoosh is just a couple of frames of audio glue under it.
const order = [
  { key: "intro", duration: scenes.intro, Component: IntroScene },
  { key: "catsEating", duration: scenes.catsEating, Component: CatsEatingScene },
  { key: "bowl", duration: scenes.bowl, Component: BowlScene },
  { key: "pao", duration: scenes.pao, Component: PaoScene },
  { key: "jinjin", duration: scenes.jinjin, Component: JinjinScene },
  { key: "cta", duration: scenes.cta, Component: CTAScene },
] as const;

export const PuraAlegriaReel: React.FC = () => {
  let cursor = 0;
  const cuts: number[] = [];
  for (const scene of order) {
    cursor += scene.duration;
    cuts.push(cursor);
  }
  // Drop the very last "cut" (end of video, nothing to glue).
  cuts.pop();

  return (
    <>
      {(() => {
        let from = 0;
        return order.map((scene) => {
          const seq = (
            <Sequence key={scene.key} from={from} durationInFrames={scene.duration}>
              <scene.Component durationInFrames={scene.duration} />
            </Sequence>
          );
          from += scene.duration;
          return seq;
        });
      })()}

      {cuts.map((cutFrame) => (
        <Sequence key={cutFrame} from={cutFrame - 6} durationInFrames={16}>
          <Audio src={staticFile(sfx.whoosh)} volume={0.35} />
        </Sequence>
      ))}
    </>
  );
};
