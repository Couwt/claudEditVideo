import { AbsoluteFill } from "remotion";
import { EDIT_CONFIG } from "../config/editConfig";

type Props = {
  variant?: "purple-yellow" | "yellow-purple" | "purple-solid" | "yellow-solid" | "white-solid";
  angle?: number;
};

// The flat / half-gradient backdrops from the reference style -- a solid
// field or a soft two-tone split, instead of a busy photographic
// background. This is what makes the product photos "pop" on top.
export const GradientBackdrop: React.FC<Props> = ({
  variant = "purple-yellow",
  angle = 125,
}) => {
  const { purple, purpleDark, yellow, white } = EDIT_CONFIG.brand;

  const backgrounds: Record<string, string> = {
    "purple-yellow": `linear-gradient(${angle}deg, ${purpleDark} 0%, ${purple} 42%, ${purple} 58%, ${yellow} 100%)`,
    "yellow-purple": `linear-gradient(${angle}deg, ${yellow} 0%, ${yellow} 42%, ${purple} 58%, ${purpleDark} 100%)`,
    "purple-solid": `linear-gradient(${angle}deg, ${purpleDark} 0%, ${purple} 100%)`,
    "yellow-solid": `linear-gradient(${angle}deg, ${yellow} 0%, #fffbd6 100%)`,
    "white-solid": `linear-gradient(${angle}deg, ${white} 0%, #f4f2ff 100%)`,
  };

  return (
    <AbsoluteFill
      style={{
        background: backgrounds[variant],
      }}
    />
  );
};
