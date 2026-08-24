import { Interactive, interpolate, useCurrentFrame } from "remotion";
import { EDIT_CONFIG } from "../config/editConfig";
import { EASE_OUT } from "../config/easing";

type Props = {
  children: React.ReactNode;
  name: string;
  startFrame?: number;
  fontSize?: number;
  color?: string;
  position?: "top" | "bottom";
};

// The elegant italic-serif "investigative reveal" caption from the
// documentary reference -- a quiet fade + rise, in contrast to the bold
// multi-size LivelyCaption used for punchier UI/CTA moments.
export const DocCaption: React.FC<Props> = ({
  children,
  name,
  startFrame = 0,
  fontSize = 44,
  color = EDIT_CONFIG.brand.white,
  position = "bottom",
}) => {
  const frame = useCurrentFrame();

  return (
    <Interactive.Div
      name={name}
      style={{
        position: "absolute",
        left: "8%",
        right: "8%",
        [position === "top" ? "top" : "bottom"]: "10%",
        textAlign: "center",
        fontFamily: EDIT_CONFIG.serifFontFamily,
        fontStyle: "italic",
        fontWeight: 400,
        fontSize,
        lineHeight: 1.25,
        color,
        textShadow: "0 3px 14px rgba(0,0,0,0.55)",
        opacity: interpolate(frame, [startFrame, startFrame + 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT,
        }),
        translate: interpolate(
          frame,
          [startFrame, startFrame + 18],
          ["0px 22px", "0px 0px"],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT,
          },
        ),
      }}
    >
      {children}
    </Interactive.Div>
  );
};
