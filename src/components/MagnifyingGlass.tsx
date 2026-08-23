type Props = {
  size: number;
  color?: string;
  glowOpacity?: number;
  glowColor?: string;
};

// A clean vector magnifying glass (not an emoji) so size, color and glow
// can be animated precisely frame by frame.
export const MagnifyingGlass: React.FC<Props> = ({
  size,
  color = "#ffffff",
  glowOpacity = 0,
  glowColor = "#f9f871",
}) => {
  const stroke = size * 0.09;

  return (
    <div
      style={{
        width: size,
        height: size,
        position: "relative",
        filter: glowOpacity > 0 ? `drop-shadow(0 0 ${size * 0.5 * glowOpacity}px ${glowColor})` : undefined,
      }}
    >
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
        <circle
          cx="42"
          cy="42"
          r="32"
          stroke={color}
          strokeWidth={stroke}
        />
        <line
          x1="65"
          y1="65"
          x2="92"
          y2="92"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};
