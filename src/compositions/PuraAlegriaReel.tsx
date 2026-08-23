import { Audio, Sequence, staticFile } from "remotion";
import { EDIT_CONFIG } from "../config/editConfig";
import { SearchIntroScene } from "../scenes/SearchIntroScene";
import { IngredientsScene } from "../scenes/IngredientsScene";
import { CatsEatingScene } from "../scenes/CatsEatingScene";
import { BowlScene } from "../scenes/BowlScene";
import { PaoScene } from "../scenes/PaoScene";
import { JinjinScene } from "../scenes/JinjinScene";
import { CTAScene } from "../scenes/CTAScene";

const { scenes, sfx } = EDIT_CONFIG;

// Scene order + a short whoosh under every cut (the search-intro and
// ingredients scenes carry their own internal sound design, so cuts
// around them are quieter).
const order = [
  { key: "searchIntro", duration: scenes.searchIntro, Component: SearchIntroScene, whooshOut: false },
  { key: "ingredients", duration: scenes.ingredients, Component: IngredientsScene, whooshOut: true },
  { key: "catsEating", duration: scenes.catsEating, Component: CatsEatingScene, whooshOut: true },
  { key: "bowl", duration: scenes.bowl, Component: BowlScene, whooshOut: true },
  { key: "pao", duration: scenes.pao, Component: PaoScene, whooshOut: true },
  { key: "jinjin", duration: scenes.jinjin, Component: JinjinScene, whooshOut: true },
  { key: "cta", duration: scenes.cta, Component: CTAScene, whooshOut: false },
] as const;

export const PuraAlegriaReel: React.FC = () => {
  const cuts: number[] = [];
  {
    let cursor = 0;
    for (const scene of order) {
      cursor += scene.duration;
      if (scene.whooshOut) cuts.push(cursor);
    }
  }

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
