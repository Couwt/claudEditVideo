import { Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { linearTiming, TransitionSeries } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import {
  EDIT_CONFIG,
  TRANSITION_START_FRAMES,
  TRANSITIONS,
} from "../config/editConfig";
import { SearchIntroScene } from "../scenes/SearchIntroScene";
import { IngredientsScene } from "../scenes/IngredientsScene";
import { CatsEatingScene } from "../scenes/CatsEatingScene";
import { BowlScene } from "../scenes/BowlScene";
import { PaoScene } from "../scenes/PaoScene";
import { JinjinScene } from "../scenes/JinjinScene";
import { CTAScene } from "../scenes/CTAScene";

const { scenes, sfx } = EDIT_CONFIG;

// Transitions are deliberately restrained -- the cut still carries the
// edit. `slide` continues an existing lateral motion, `dissolve` marks a
// change of world (UI -> documentary desk), `fade` closes the piece.
export const PuraAlegriaReel: React.FC = () => {
  return (
    <>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={scenes.searchIntro}>
          <SearchIntroScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITIONS.slide })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.ingredients}>
          <IngredientsScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITIONS.dissolve })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.catsEating}>
          <CatsEatingScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITIONS.slide })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.bowl}>
          <BowlScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITIONS.slide })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.pao}>
          <PaoScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={linearTiming({ durationInFrames: TRANSITIONS.slide })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.jinjin}>
          <JinjinScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITIONS.fade })}
        />

        <TransitionSeries.Sequence durationInFrames={scenes.cta}>
          <CTAScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* a light whoosh under each transition, glueing the cut */}
      {TRANSITION_START_FRAMES.map((f) => (
        <Sequence key={f} from={f - 4} durationInFrames={14}>
          <Audio src={staticFile(sfx.whoosh)} volume={0.28} />
        </Sequence>
      ))}
    </>
  );
};
