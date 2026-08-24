import { AbsoluteFill, Interactive, interpolate, useCurrentFrame } from "remotion";
import { GradientBackdrop } from "../components/GradientBackdrop";
import { GlowText } from "../components/GlowText";
import { EDIT_CONFIG } from "../config/editConfig";
import { EASE_BACK_OUT } from "../config/easing";

const INGREDIENTS = [
  { emoji: "🐟", text: "sardina, caballa o bonito" },
  { emoji: "🍗", text: "hueso carnoso de pollo" },
  { emoji: "🍗", text: "vísceras de pollo" },
  { emoji: "🥦", text: "brócoli y/o espinaca" },
  { emoji: "💊", text: "taurina" },
];

const ROW_START = 24;
const ROW_STAGGER = 14;
const DOSAGE_START = ROW_START + INGREDIENTS.length * ROW_STAGGER + 14;

export const IngredientsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { navyDark, orange, white } = EDIT_CONFIG.brand;

  return (
    <AbsoluteFill name="Scene: ingredients">
      <GradientBackdrop variant="orange-navy" angle={120} />
      <AbsoluteFill
        name="Ingredients stack"
        style={{ alignItems: "center", justifyContent: "center" }}
      >
        <Interactive.Div
          name="Ingredients heading"
          style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 26 }}
        >
          <Interactive.Div
            name="Fish badge"
            style={{
              fontSize: 54,
              filter: `drop-shadow(0 0 22px ${orange})`,
              // callback to the intro: pops in oversized, settles to a badge
              scale: interpolate(frame, [0, 14], [2.2, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE_BACK_OUT,
                output: "perceptual-scale",
              }),
            }}
          >
            🐟
          </Interactive.Div>
          <GlowText
            name="Ingredients title"
            fontSize={52}
            weight={900}
            color={navyDark}
            glowColor={white}
            startFrame={4}
          >
            ingredientes
          </GlowText>
        </Interactive.Div>

        <Interactive.Div
          name="Ingredient rows"
          style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center" }}
        >
          {INGREDIENTS.map((ing, i) => {
            const appearAt = ROW_START + i * ROW_STAGGER;

            return (
              <Interactive.Div
                key={ing.text}
                name={`Ingredient: ${ing.text}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  background: "rgba(255,255,255,0.92)",
                  borderRadius: 40,
                  padding: "14px 30px",
                  boxShadow: "0 0 24px rgba(28,18,86,0.25)",
                  opacity: interpolate(frame, [appearAt, appearAt + 6], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                  translate: interpolate(
                    frame,
                    [appearAt, appearAt + 16],
                    ["-60px 0px", "0px 0px"],
                    {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: EASE_BACK_OUT,
                    },
                  ),
                  scale: interpolate(frame, [appearAt, appearAt + 16], [0.85, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: EASE_BACK_OUT,
                    output: "perceptual-scale",
                  }),
                }}
              >
                <Interactive.Span name="Ingredient emoji" style={{ fontSize: 34 }}>
                  {ing.emoji}
                </Interactive.Span>
                <Interactive.Span
                  name="Ingredient label"
                  style={{
                    fontFamily: EDIT_CONFIG.fontFamily,
                    fontWeight: 700,
                    fontSize: 32,
                    color: navyDark,
                  }}
                >
                  {ing.text}
                </Interactive.Span>
              </Interactive.Div>
            );
          })}
        </Interactive.Div>

        <div style={{ height: 30 }} />
        <GlowText
          name="Dosage line 1"
          fontSize={34}
          weight={700}
          color={navyDark}
          glowColor={white}
          startFrame={DOSAGE_START}
        >
          recomendado: 3 al 5% del peso ⚖️
        </GlowText>
        <GlowText
          name="Dosage line 2"
          fontSize={30}
          weight={600}
          color={navyDark}
          glowColor={white}
          startFrame={DOSAGE_START + 6}
        >
          ideal de tu gato
        </GlowText>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
