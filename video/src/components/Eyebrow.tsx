import { color, fonts } from "../theme";
import { Reveal } from "./Reveal";

export const Eyebrow: React.FC<{ text: string; delay?: number; tint?: string }> = ({ text, delay = 0, tint = color.violet }) => (
  <Reveal delay={delay} y={12}>
    <div style={{ fontFamily: fonts.mono, fontSize: 26, color: tint, letterSpacing: "0.02em" }}>{text}</div>
  </Reveal>
);

export const SceneHeading: React.FC<{ text: string; delay?: number }> = ({ text, delay = 4 }) => (
  <Reveal delay={delay}>
    <div
      style={{
        fontFamily: fonts.display,
        fontWeight: 700,
        fontSize: 76,
        lineHeight: 1.05,
        color: color.ink,
        letterSpacing: "-0.01em",
        marginTop: 18,
      }}
    >
      {text}
    </div>
  </Reveal>
);

export const Chip: React.FC<{ text: string; tint: string }> = ({ text, tint }) => (
  <div
    style={{
      fontFamily: fonts.mono,
      fontSize: 22,
      padding: "8px 16px",
      borderRadius: 999,
      color: tint,
      border: `1px solid ${tint}55`,
      background: `${tint}14`,
      whiteSpace: "nowrap",
    }}
  >
    {text}
  </div>
);
