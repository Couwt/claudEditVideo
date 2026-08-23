import { Audio, Sequence, staticFile } from "remotion";
import { EDIT_CONFIG } from "../config/editConfig";
import { HookScene } from "../scenes/HookScene";
import { QuestionScene } from "../scenes/QuestionScene";
import { CatsEatingScene } from "../scenes/CatsEatingScene";
import { BiofelisScene } from "../scenes/BiofelisScene";
import { BowlScene } from "../scenes/BowlScene";
import { PaoScene } from "../scenes/PaoScene";
import { JinjinScene } from "../scenes/JinjinScene";
import { CTAScene } from "../scenes/CTAScene";

const { scenes, sfx } = EDIT_CONFIG;

// Scene order + a short whoosh under every cut. Fast hook up front, then
// one quick beat per idea -- nothing lingers.
const order = [
  { key: "hook", duration: scenes.hook, Component: HookScene },
  { key: "question", duration: scenes.question, Component: QuestionScene },
  { key: "catsEating", duration: scenes.catsEating, Component: CatsEatingScene },
  { key: "biofelis", duration: scenes.biofelis, Component: BiofelisScene },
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
        <Sequence key={cutFrame} from={cutFrame - 5} durationInFrames={14}>
          <Audio src={staticFile(sfx.whoosh)} volume={0.3} />
        </Sequence>
      ))}
    </>
  );
};
