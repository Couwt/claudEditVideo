import { Interactive, interpolate, useCurrentFrame } from "remotion";
import { EDIT_CONFIG } from "../config/editConfig";
import { EASE_OUT } from "../config/easing";

type Props = {
  children: React.ReactNode;
  name: string;
  startFrame?: number;
  /** "narration" = italic serif line; "statement" = large display line. */
  variant?: "narration" | "statement";
  anchor?: "top" | "center" | "bottom";
  color?: string;
  fontSize?: number;
};

// Text laid over the photograph, never over an empty background. It drifts
// upward as it fades in, so it moves with the shot instead of popping on
// like a slide bullet.
export const OverlayText: React.FC<Props> = ({
  children,
  name,
  startFrame = 0,
  variant = "narration",
  anchor = "bottom",
  color = "#ffffff",
  fontSize,
}) => {
  const frame = useCurrentFrame();
  const isStatement = variant === "statement";

  const position =
    anchor === "top"
      ? { top: "13%" }
      : anchor === "center"
        ? { top: "44%" }
        : { bottom: "13%" };

  return (
    <Interactive.Div
      name={name}
      style={{
        position: "absolute",
        left: "7%",
        right: "7%",
        ...position,
        textAlign: "center",
        color,
        fontFamily: isStatement
          ? EDIT_CONFIG.fontFamily
          : EDIT_CONFIG.serifFontFamily,
        fontStyle: isStatement ? "normal" : "italic",
        fontWeight: isStatement ? 900 : 400,
        fontSize: fontSize ?? (isStatement ? 96 : 46),
        lineHeight: isStatement ? 0.98 : 1.28,
        letterSpacing: isStatement ? "-0.02em" : "0",
        textShadow: "0 4px 24px rgba(0,0,0,0.85), 0 1px 3px rgba(0,0,0,0.9)",
        opacity: interpolate(frame, [startFrame, startFrame + 12], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT,
        }),
        // keeps drifting after it lands, so nothing ever sits perfectly still
        translate: interpolate(
          frame,
          [startFrame, startFrame + 12, startFrame + 120],
          ["0px 26px", "0px 0px", "0px -14px"],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT },
        ),
      }}
    >
      {children}
    </Interactive.Div>
  );
};
