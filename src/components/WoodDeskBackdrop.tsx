import { AbsoluteFill } from "remotion";
import { EDIT_CONFIG } from "../config/editConfig";

// The "documentary desk" surface from the reference style: a dark wood
// table with visible grain and a soft vignette, instead of a flat brand
// gradient. Photos get presented as Polaroids on top of this.
export const WoodDeskBackdrop: React.FC = () => {
  const { woodDark, woodLight } = EDIT_CONFIG.desk;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(100deg, ${woodDark} 0%, ${woodLight} 50%, ${woodDark} 100%)`,
      }}
    >
      {/* grain lines */}
      <AbsoluteFill
        style={{
          background: `repeating-linear-gradient(100deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 1px, transparent 1px, transparent 5px)`,
          mixBlendMode: "multiply",
          opacity: 0.6,
        }}
      />
      {/* vignette */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 45%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
