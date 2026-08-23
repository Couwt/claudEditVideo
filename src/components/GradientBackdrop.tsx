import { AbsoluteFill } from "remotion";
import { EDIT_CONFIG } from "../config/editConfig";

type Props = {
  variant?: "navy-orange" | "orange-navy" | "navy-solid" | "orange-solid" | "white-solid";
  angle?: number;
};

// The flat / half-gradient backdrops used for UI-style scenes (the search
// bar, the ingredient card) -- a solid field or a soft two-tone split, in
// the brand's navy/orange, not a busy photographic background.
export const GradientBackdrop: React.FC<Props> = ({
  variant = "navy-orange",
  angle = 125,
}) => {
  const { navy, navyDark, orange, white } = EDIT_CONFIG.brand;

  const backgrounds: Record<string, string> = {
    "navy-orange": `linear-gradient(${angle}deg, ${navyDark} 0%, ${navy} 42%, ${navy} 58%, ${orange} 100%)`,
    "orange-navy": `linear-gradient(${angle}deg, ${orange} 0%, ${orange} 42%, ${navy} 58%, ${navyDark} 100%)`,
    "navy-solid": `linear-gradient(${angle}deg, ${navyDark} 0%, ${navy} 100%)`,
    "orange-solid": `linear-gradient(${angle}deg, ${orange} 0%, #ffab6e 100%)`,
    "white-solid": `linear-gradient(${angle}deg, ${white} 0%, #ece9fb 100%)`,
  };

  return (
    <AbsoluteFill
      style={{
        background: backgrounds[variant],
      }}
    />
  );
};
