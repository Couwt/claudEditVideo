import { interpolate, useCurrentFrame } from "remotion";
import { EDIT_CONFIG } from "../config/editConfig";
import { powerOut } from "../config/easing";

type Props = {
  children: React.ReactNode;
  startFrame?: number;
  fontSize?: number;
  color?: string;
  position?: "top" | "bottom";
};

// The elegant italic-serif "investigative reveal" caption from the
// documentary reference -- a quiet fade + rise instead of the bold,
// multi-size LivelyCaption used for punchier UI/CTA moments.
export const DocCaption: React.FC<Props> = ({
  children,
  startFrame = 0,
  fontSize = 44,
  color = EDIT_CONFIG.brand.white,
  position = "bottom",
}) => {
  const frame = useCurrentFrame();
  const local = frame - startFrame;

  const appear = interpolate(local, [0, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: powerOut(2),
  });

  return (
    <div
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
        opacity: appear,
        transform: `translateY(${(1 - appear) * 22}px)`,
        textShadow: "0 3px 14px rgba(0,0,0,0.55)",
      }}
    >
      {children}
    </div>
  );
};
