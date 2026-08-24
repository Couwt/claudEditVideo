import {
  AbsoluteFill,
  Interactive,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Audio } from "@remotion/media";
import { GradientBackdrop } from "../components/GradientBackdrop";
import { MagnifyingGlass } from "../components/MagnifyingGlass";
import { GlowText } from "../components/GlowText";
import { EDIT_CONFIG } from "../config/editConfig";
import {
  EASE_BACK_OUT,
  EASE_ELASTIC_OUT,
  EASE_IN_OUT,
  EASE_OUT,
} from "../config/easing";

const TYPED_TEXT = "comida real para gato";

// Phase boundaries, in local frames (30fps).
const P = {
  glassPopEnd: 16,
  shrinkStart: 14,
  shrinkEnd: 34,
  inputOpenStart: 28,
  inputOpenEnd: 46,
  typingStart: 48,
  typingEnd: 112,
  clickStart: 126,
  clickHit: 140,
  slideStart: 146,
  slideEnd: 164,
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const SearchIntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { navyDark, orange, white } = EDIT_CONFIG.brand;

  const showBigGlass = frame < P.shrinkEnd;
  // key-tick SFX while typing
  const tickFrames: number[] = [];
  for (let f = P.typingStart; f < P.typingEnd; f += 3) tickFrames.push(f);

  const typedText = TYPED_TEXT.slice(
    0,
    Math.floor(
      interpolate(frame, [P.typingStart, P.typingEnd], [0, TYPED_TEXT.length], clamp),
    ),
  );
  const cursorOn =
    frame >= P.typingStart && frame < P.clickStart && Math.floor(frame / 8) % 2 === 0;

  const logoGlow = interpolate(
    frame,
    [P.clickHit, P.clickHit + 4, P.clickHit + 22],
    [0, 1.6, 0.4],
    clamp,
  );

  return (
    <AbsoluteFill name="Scene: search intro">
      <GradientBackdrop variant="navy-solid" angle={135} />

      {/* magnifier + input + logo, all exiting together at the end */}
      <AbsoluteFill
        name="Search group"
        style={{
          translate: interpolate(
            frame,
            [P.slideStart, P.slideEnd],
            ["0px 0px", "-1400px 0px"],
            { ...clamp, easing: EASE_IN_OUT },
          ),
          opacity: interpolate(frame, [P.slideStart + 8, P.slideEnd], [1, 0], clamp),
        }}
      >
        {showBigGlass ? (
          <AbsoluteFill
            name="Big magnifier"
            style={{ alignItems: "center", justifyContent: "center" }}
          >
            <Interactive.Div
              name="Magnifier holder"
              style={{
                position: "relative",
                translate: interpolate(
                  frame,
                  [P.shrinkStart, P.shrinkEnd],
                  ["0px 0px", "-260px 0px"],
                  { ...clamp, easing: EASE_OUT },
                ),
                scale: interpolate(frame, [0, P.glassPopEnd], [0.3, 1], {
                  ...clamp,
                  easing: EASE_BACK_OUT,
                  output: "perceptual-scale",
                }),
              }}
            >
              <Interactive.Div
                name="Glow halo"
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  width: 220,
                  height: 220,
                  borderRadius: "50%",
                  background: `radial-gradient(circle, ${orange}99 0%, transparent 70%)`,
                  translate: "-50% -50%",
                  scale: interpolate(
                    frame,
                    [P.shrinkStart, P.shrinkStart + 14],
                    [0.6, 2.6],
                    { ...clamp, output: "perceptual-scale" },
                  ),
                  opacity: interpolate(
                    frame,
                    [P.shrinkStart, P.shrinkStart + 4, P.shrinkStart + 16],
                    [0, 0.8, 0],
                    clamp,
                  ),
                }}
              />
              <MagnifyingGlass
                name="Magnifier"
                size={220}
                color={white}
                glowColor={orange}
                glowOpacity={interpolate(
                  frame,
                  [P.shrinkStart, P.shrinkStart + 8, P.shrinkEnd],
                  [0, 1.4, 0.2],
                  clamp,
                )}
              />
            </Interactive.Div>
          </AbsoluteFill>
        ) : null}

        <AbsoluteFill
          name="Search bar row"
          style={{ alignItems: "center", justifyContent: "center" }}
        >
          <Interactive.Div
            name="Search bar"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              maxWidth: 760,
              height: 108,
              background: white,
              borderRadius: 54,
              padding: "0 22px",
              boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
              overflow: "hidden",
              width: interpolate(
                frame,
                [P.inputOpenStart, P.inputOpenEnd],
                [0, 760],
                { ...clamp, easing: EASE_OUT },
              ),
              opacity: interpolate(
                frame,
                [P.inputOpenStart, P.inputOpenStart + 6],
                [0, 1],
                clamp,
              ),
            }}
          >
            {showBigGlass ? null : (
              <div style={{ flexShrink: 0 }}>
                <MagnifyingGlass name="Search icon" size={44} color={navyDark} />
              </div>
            )}
            <Interactive.Div
              name="Typed query"
              style={{
                fontFamily: EDIT_CONFIG.fontFamily,
                fontWeight: 600,
                fontSize: 40,
                color: navyDark,
                whiteSpace: "nowrap",
              }}
            >
              {typedText}
              <span style={{ opacity: cursorOn ? 1 : 0 }}>|</span>
            </Interactive.Div>

            <div style={{ flex: 1 }} />

            <Interactive.Div
              name="Brand button"
              style={{
                flexShrink: 0,
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: navyDark,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 0 ${(28 * logoGlow).toFixed(1)}px ${orange}, 0 0 ${(12 * logoGlow).toFixed(1)}px ${white}`,
                // elastic click feedback -- the one juicy bounce in the scene
                scale: interpolate(frame, [P.clickHit, P.clickHit + 26], [1, 1.22], {
                  ...clamp,
                  easing: EASE_ELASTIC_OUT,
                  output: "perceptual-scale",
                }),
              }}
            >
              <Interactive.Span
                name="Brand initial"
                style={{
                  fontSize: 30,
                  fontWeight: 900,
                  color: orange,
                  fontFamily: EDIT_CONFIG.fontFamily,
                }}
              >
                P
              </Interactive.Span>
            </Interactive.Div>
          </Interactive.Div>
        </AbsoluteFill>

        <AbsoluteFill
          name="Click pointer layer"
          style={{ alignItems: "center", justifyContent: "center" }}
        >
          <Interactive.Div
            name="Click pointer"
            style={{
              position: "absolute",
              fontSize: 46,
              translate: interpolate(
                frame,
                [P.clickStart, P.clickHit],
                ["420px 420px", "330px 6px"],
                { ...clamp, easing: EASE_OUT },
              ),
              opacity: interpolate(
                frame,
                [P.clickStart, P.clickStart + 6, P.clickHit + 10],
                [0, 1, 0],
                clamp,
              ),
            }}
          >
            👆
          </Interactive.Div>
        </AbsoluteFill>
      </AbsoluteFill>

      {/* brand reveal, sliding in as the search group exits */}
      <AbsoluteFill
        name="Brand reveal"
        style={{
          alignItems: "center",
          justifyContent: "center",
          translate: interpolate(
            frame,
            [P.slideStart + 2, P.slideStart + 20],
            ["180px 0px", "0px 0px"],
            { ...clamp, easing: EASE_OUT },
          ),
          opacity: interpolate(
            frame,
            [P.slideStart + 2, P.slideStart + 22],
            [0, 1],
            clamp,
          ),
        }}
      >
        <GlowText name="Reveal eyebrow" fontSize={34} weight={600} color="#e0ddf5">
          te presentamos la línea
        </GlowText>
        <div style={{ height: 8 }} />
        <GlowText name="Reveal title" fontSize={92} weight={900} color={white}>
          BioFelis
        </GlowText>
        <div style={{ height: 8 }} />
        <GlowText name="Reveal brand" fontSize={38} weight={600} color={orange}>
          de PurAlegría 💜
        </GlowText>
      </AbsoluteFill>

      {tickFrames.map((f) => (
        <Sequence key={f} from={f} durationInFrames={4}>
          <Audio src={staticFile("audio/key-tick.wav")} volume={0.5} />
        </Sequence>
      ))}
      <Sequence from={P.clickHit} durationInFrames={20}>
        <Audio src={staticFile("audio/click-ding.wav")} volume={0.8} />
      </Sequence>
      <Sequence from={P.clickStart} durationInFrames={10}>
        <Audio src={staticFile("audio/whoosh.wav")} volume={0.25} />
      </Sequence>
    </AbsoluteFill>
  );
};
