import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GradientBackdrop } from "../components/GradientBackdrop";
import { GlowText } from "../components/GlowText";
import { EDIT_CONFIG } from "../config/editConfig";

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

export const IngredientsScene: React.FC<{ durationInFrames: number }> = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { purpleDark, yellow, white } = EDIT_CONFIG.brand;

  // callback emoji from the intro: pops big, shrinks into a small badge
  // next to the title as it fades in.
  const emojiPop = spring({ frame, fps, config: { damping: 10, stiffness: 200, mass: 0.5 } });
  const emojiScale = interpolate(frame, [0, 14], [2.2, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <GradientBackdrop variant="yellow-purple" angle={120} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 26 }}>
          <div
            style={{
              fontSize: 54 * Math.min(emojiPop, 1) * (emojiScale / 2.2 + 0.5),
              transform: `scale(${emojiScale})`,
              filter: `drop-shadow(0 0 22px ${yellow})`,
            }}
          >
            🐟
          </div>
          <GlowText fontSize={52} weight={900} color={purpleDark} glowColor={white} startFrame={4}>
            ingredientes
          </GlowText>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center" }}>
          {INGREDIENTS.map((ing, i) => {
            const appearAt = ROW_START + i * ROW_STAGGER;
            const local = frame - appearAt;
            const pop = spring({
              frame: local,
              fps,
              config: { damping: 13, stiffness: 190, mass: 0.6 },
            });
            const visible = local >= 0;

            return (
              <div
                key={ing.text}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  background: "rgba(255,255,255,0.92)",
                  borderRadius: 40,
                  padding: "14px 30px",
                  opacity: visible ? Math.min(pop * 1.3, 1) : 0,
                  transform: `translateX(${visible ? (1 - Math.min(pop, 1)) * -60 : -60}px) scale(${0.85 + Math.min(pop, 1) * 0.15})`,
                  boxShadow: `0 0 24px rgba(75,20,202,0.25)`,
                }}
              >
                <span style={{ fontSize: 34 }}>{ing.emoji}</span>
                <span
                  style={{
                    fontFamily: EDIT_CONFIG.fontFamily,
                    fontWeight: 700,
                    fontSize: 32,
                    color: purpleDark,
                  }}
                >
                  {ing.text}
                </span>
              </div>
            );
          })}
        </div>

        <div style={{ height: 30 }} />
        <GlowText fontSize={34} weight={700} color={purpleDark} glowColor={white} startFrame={DOSAGE_START}>
          recomendado: 3 al 5% del peso ⚖️
        </GlowText>
        <GlowText fontSize={30} weight={600} color={purpleDark} glowColor={white} startFrame={DOSAGE_START + 6}>
          ideal de tu gato
        </GlowText>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
