import { AbsoluteFill, Interactive, interpolate, useCurrentFrame } from "remotion";
import { CinematicShot } from "../components/CinematicShot";
import { EDIT_CONFIG } from "../config/editConfig";
import { EASE_OUT } from "../config/easing";

const INGREDIENTS = [
  "sardina",
  "hueso carnoso de pollo",
  "vísceras",
  "brócoli y espinaca",
  "taurina",
];

const FIRST_AT = 14;
const STAGGER = 15;

// The ingredient beat: the same macro shot of the food, still moving,
// with each ingredient named over it. The list builds in place rather
// than cutting to a card, so the food stays on screen the whole time.
export const IngredientsShot: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill name="Shot: ingredients">
      <CinematicShot
        name="ingredients"
        src="images/barf-bowl.jpg"
        durationInFrames={durationInFrames}
        move="pan-right"
        intensity={1.1}
        // deliberately wider than the macro that opened the piece, so
        // returning to this photograph reads as a new angle
        baseScale={1.16}
        focus="50% 38%"
      />
      <Interactive.Div
        name="Ingredient list"
        style={{
          position: "absolute",
          left: "9%",
          right: "9%",
          bottom: "12%",
          display: "flex",
          flexDirection: "column",
          gap: 10,
          alignItems: "flex-start",
        }}
      >
        {INGREDIENTS.map((item, i) => {
          const at = FIRST_AT + i * STAGGER;

          return (
            <Interactive.Div
              key={item}
              name={`Ingredient: ${item}`}
              style={{
                fontFamily: EDIT_CONFIG.serifFontFamily,
                fontStyle: "italic",
                fontSize: 44,
                color: "#ffffff",
                textShadow: "0 4px 22px rgba(0,0,0,0.9)",
                opacity: interpolate(frame, [at, at + 10], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: EASE_OUT,
                }),
                translate: interpolate(
                  frame,
                  [at, at + 10],
                  ["-22px 0px", "0px 0px"],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT },
                ),
              }}
            >
              {item}
            </Interactive.Div>
          );
        })}
      </Interactive.Div>
    </AbsoluteFill>
  );
};
