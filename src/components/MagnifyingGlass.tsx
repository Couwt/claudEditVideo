import { Interactive } from "remotion";

type Props = {
  size: number;
  name: string;
  color?: string;
  glowOpacity?: number;
  glowColor?: string;
};

// A clean vector magnifying glass (not an emoji) so size, color and glow
// can be animated precisely frame by frame -- and its parts stay
// selectable in the Studio.
export const MagnifyingGlass: React.FC<Props> = ({
  size,
  name,
  color = "#ffffff",
  glowOpacity = 0,
  glowColor = "#eb7732",
}) => {
  const stroke = size * 0.09;

  return (
    <Interactive.Svg
      name={name}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      style={{
        filter:
          glowOpacity > 0
            ? `drop-shadow(0 0 ${size * 0.5 * glowOpacity}px ${glowColor})`
            : undefined,
      }}
    >
      <Interactive.Circle
        name="Lens"
        cx="42"
        cy="42"
        r="32"
        stroke={color}
        strokeWidth={stroke}
      />
      <Interactive.Line
        name="Handle"
        x1="65"
        y1="65"
        x2="92"
        y2="92"
        stroke={color}
        strokeWidth={stroke}
        strokeLinecap="round"
      />
    </Interactive.Svg>
  );
};
