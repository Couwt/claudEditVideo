import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { Shot, type ShotSpec } from "../scenes/Shot";
import { IngredientsShot } from "../scenes/IngredientsShot";
import { CTAShot } from "../scenes/CTAShot";
import { EDIT_CONFIG } from "../config/editConfig";

const D = EDIT_CONFIG.scenes;

// The edit, as data. Hard cuts throughout -- the reference language is a
// cut between two moving shots, not a transition effect.
const SHOTS: ShotSpec[] = [
  {
    key: "hook",
    // opens as a tight macro on the texture -- the ingredients beat later
    // returns to this same photo much wider, so the two read as a detail
    // and a wide rather than a repeat
    src: "images/barf-bowl.jpg",
    durationInFrames: D.hook,
    move: "push-in",
    intensity: 1.1,
    baseScale: 1.55,
    focus: "46% 62%",
    grade: 1.2,
    lines: [{ text: "Esto no parece comida de gato.", startFrame: 10 }],
  },
  {
    key: "turn",
    src: "images/cats-eating.jpg",
    durationInFrames: D.turn,
    move: "pull-out",
    intensity: 1.2,
    focus: "34% 60%",
    lines: [{ text: "Ellos opinan distinto.", startFrame: 8 }],
  },
  {
    key: "product",
    src: "images/biofelis-package.jpg",
    durationInFrames: D.product,
    move: "push-in",
    intensity: 1.25,
    focus: "32% 52%",
    // the label already reads BIOFELIS -- a statement over it would just
    // collide with the printed type, so the line adds meaning instead
    lines: [{ text: "Hecho aquí. Sin relleno.", startFrame: 10 }],
  },
];

const AFTER_INGREDIENTS: ShotSpec[] = [
  {
    key: "proof",
    src: "images/pao.jpg",
    durationInFrames: D.proof,
    move: "push-in",
    intensity: 1.15,
    focus: "50% 26%",
    lines: [{ text: "Nada que no puedas nombrar.", startFrame: 8 }],
  },
  {
    key: "emotion",
    src: "images/jinjin.jpg",
    durationInFrames: D.emotion,
    move: "drift-up",
    intensity: 1.1,
    focus: "58% 32%",
    lines: [{ text: "Cada peludo es diferente.", startFrame: 8 }],
  },
];

export const PuraAlegriaReel: React.FC = () => {
  const timeline: { key: string; duration: number; node: React.ReactNode }[] = [
    ...SHOTS.map((spec) => ({
      key: spec.key,
      duration: spec.durationInFrames,
      node: <Shot spec={spec} />,
    })),
    {
      key: "ingredients",
      duration: D.ingredients,
      node: <IngredientsShot durationInFrames={D.ingredients} />,
    },
    ...AFTER_INGREDIENTS.map((spec) => ({
      key: spec.key,
      duration: spec.durationInFrames,
      node: <Shot spec={spec} />,
    })),
    { key: "cta", duration: D.cta, node: <CTAShot durationInFrames={D.cta} /> },
  ];

  let cursor = 0;
  const placed = timeline.map((item) => {
    const from = cursor;
    cursor += item.duration;
    return { ...item, from };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {placed.map((item) => (
        <Sequence key={item.key} from={item.from} durationInFrames={item.duration}>
          {item.node}
        </Sequence>
      ))}

      {/* a breath of air under each cut, keeping the hard cuts from feeling dry */}
      {placed.slice(1).map((item) => (
        <Sequence key={`sfx-${item.key}`} from={item.from - 3} durationInFrames={12}>
          <Audio src={staticFile(EDIT_CONFIG.sfx.whoosh)} volume={0.22} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
