import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { GradientBackdrop } from "../components/GradientBackdrop";
import { MagnifyingGlass } from "../components/MagnifyingGlass";
import { GlowText } from "../components/GlowText";
import { EDIT_CONFIG } from "../config/editConfig";
import { backOut, elasticOut, powerInOut, powerOut } from "../config/easing";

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

const clampInterp = (
  frame: number,
  range: [number, number],
  out: [number, number],
) =>
  interpolate(frame, range, out, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const SearchIntroScene: React.FC<{ durationInFrames: number }> = () => {
  const frame = useCurrentFrame();
  const { navyDark, orange, white } = EDIT_CONFIG.brand;

  // --- magnifying glass: pop in center (GSAP back.out(1.7) overshoot),
  // then shrink + glow + move left ---
  const bigScale = interpolate(frame, [0, P.glassPopEnd], [0.3, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: backOut(1.7),
  });

  const shrinkProgress = interpolate(frame, [P.shrinkStart, P.shrinkEnd], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: powerOut(3),
  });
  const glassX = interpolate(shrinkProgress, [0, 1], [0, -260]);
  const glowOpacity = interpolate(
    frame,
    [P.shrinkStart, P.shrinkStart + 8, P.shrinkEnd],
    [0, 1.4, 0.2],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const haloScale = clampInterp(frame, [P.shrinkStart, P.shrinkStart + 14], [0.6, 2.6]);
  const haloOpacity = interpolate(
    frame,
    [P.shrinkStart, P.shrinkStart + 4, P.shrinkStart + 16],
    [0, 0.8, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const showBigGlass = frame < P.shrinkEnd;
  const glassScale = frame < P.shrinkStart ? bigScale : interpolate(shrinkProgress, [0, 1], [bigScale, 1]);

  // --- search input: draws open (power3.out), holds the small magnifier + typed text ---
  const inputWidth = interpolate(frame, [P.inputOpenStart, P.inputOpenEnd], [0, 760], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: powerOut(3),
  });
  const inputOpacity = clampInterp(frame, [P.inputOpenStart, P.inputOpenStart + 6], [0, 1]);

  const typedCount = Math.floor(
    clampInterp(frame, [P.typingStart, P.typingEnd], [0, TYPED_TEXT.length]),
  );
  const typedText = TYPED_TEXT.slice(0, typedCount);
  const cursorOn =
    frame >= P.typingStart && frame < P.clickStart && Math.floor(frame / 8) % 2 === 0;

  // key-tick sfx while typing
  const tickFrames: number[] = [];
  for (let f = P.typingStart; f < P.typingEnd; f += 3) tickFrames.push(f);

  // --- click cursor sliding in to the logo button ---
  const clickProgress = clampInterp(frame, [P.clickStart, P.clickHit], [0, 1]);
  const pointerX = interpolate(clickProgress, [0, 1], [420, 330]);
  const pointerY = interpolate(clickProgress, [0, 1], [420, 6]);
  const pointerOpacity = interpolate(
    frame,
    [P.clickStart, P.clickStart + 6, P.clickHit + 10],
    [0, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // GSAP elastic.out(1, 0.3) click feedback -- the one deliberately
  // "juicy" bounce in this scene, reserved for the moment of impact.
  const logoElastic = interpolate(frame, [P.clickHit, P.clickHit + 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: elasticOut(1, 0.3),
  });
  const logoPulse = interpolate(logoElastic, [0, 1], [1, 1.22]);
  const logoGlow = interpolate(
    frame,
    [P.clickHit, P.clickHit + 4, P.clickHit + 22],
    [0, 1.6, 0.4],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // --- everything slides left off-canvas (power2.inOut -- eases in and
  // out of the drag rather than a linear slide), brand reveal slides in ---
  const groupSlideX = interpolate(frame, [P.slideStart, P.slideEnd], [0, -1400], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: powerInOut(2),
  });
  const groupOpacity = clampInterp(frame, [P.slideStart + 8, P.slideEnd], [1, 0]);
  const revealX = interpolate(frame, [P.slideStart + 2, P.slideStart + 20], [180, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: powerOut(2),
  });
  const revealOpacity = clampInterp(frame, [P.slideStart + 2, P.slideStart + 22], [0, 1]);

  return (
    <AbsoluteFill>
      <GradientBackdrop variant="navy-solid" angle={135} />

      {/* group: magnifier + input + logo, all move/fade together at the end */}
      <AbsoluteFill
        style={{
          transform: `translateX(${groupSlideX}px)`,
          opacity: groupOpacity,
        }}
      >
        {showBigGlass && (
          <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
            <div style={{ position: "relative", transform: `translateX(${glassX}px) scale(${glassScale})` }}>
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: "50%",
                  width: 220,
                  height: 220,
                  borderRadius: "50%",
                  transform: `translate(-50%, -50%) scale(${haloScale})`,
                  opacity: haloOpacity,
                  background: `radial-gradient(circle, ${orange}99 0%, transparent 70%)`,
                }}
              />
              <MagnifyingGlass size={220} color={white} glowOpacity={glowOpacity} glowColor={orange} />
            </div>
          </AbsoluteFill>
        )}

        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              width: inputWidth,
              maxWidth: 760,
              height: 108,
              opacity: inputOpacity,
              background: white,
              borderRadius: 54,
              padding: "0 22px",
              boxShadow: "0 20px 50px rgba(0,0,0,0.35)",
              overflow: "hidden",
            }}
          >
            {!showBigGlass && (
              <div style={{ flexShrink: 0 }}>
                <MagnifyingGlass size={44} color={navyDark} />
              </div>
            )}
            <div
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
            </div>

            <div style={{ flex: 1 }} />

            {/* logo / search button at the right edge of the input */}
            <div
              style={{
                flexShrink: 0,
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: navyDark,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `scale(${logoPulse})`,
                boxShadow: `0 0 ${28 * logoGlow}px ${orange}, 0 0 ${12 * logoGlow}px ${white}`,
              }}
            >
              <span style={{ fontSize: 30, fontWeight: 900, color: orange, fontFamily: EDIT_CONFIG.fontFamily }}>
                P
              </span>
            </div>
          </div>
        </AbsoluteFill>

        {/* click pointer sliding in toward the logo */}
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
          <div
            style={{
              position: "absolute",
              transform: `translate(${pointerX}px, ${pointerY}px)`,
              opacity: pointerOpacity,
              fontSize: 46,
            }}
          >
            👆
          </div>
        </AbsoluteFill>
      </AbsoluteFill>

      {/* brand reveal, slides in from the right as the search group exits */}
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "center",
          transform: `translateX(${revealX}px)`,
          opacity: revealOpacity,
        }}
      >
        <GlowText fontSize={34} weight={600} color="#e8e0ff" glowColor={orange}>
          te presentamos la línea
        </GlowText>
        <div style={{ height: 8 }} />
        <GlowText fontSize={92} weight={900} color={white} glowColor={orange}>
          BioFelis
        </GlowText>
        <div style={{ height: 8 }} />
        <GlowText fontSize={38} weight={600} color={orange} glowColor={orange}>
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
