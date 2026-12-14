import { AbsoluteFill } from "remotion";
import { tech } from "../content/profile";
import { accent, color, fonts } from "../theme";
import { Eyebrow, SceneHeading } from "../components/Eyebrow";
import { Reveal, useReveal } from "../components/Reveal";

const Column: React.FC<{ group: (typeof tech.groups)[number]; index: number }> = ({ group, index }) => {
  const start = 30 + index * 22;
  const tint = accent(group.accent);
  const p = useReveal(start, 30);
  return (
    <div
      style={{
        background: "rgba(21,21,42,0.55)",
        border: `1px solid ${color.line}`,
        borderTop: `3px solid ${tint}`,
        borderRadius: 14,
        padding: "34px 34px 40px",
        opacity: p,
        transform: `translateY(${(1 - p) * 40}px)`,
      }}
    >
      <div style={{ fontFamily: fonts.mono, fontSize: 24, color: tint }}>{group.label}</div>
      {group.items.map((item, i) => (
        <Reveal key={item} delay={start + 12 + i * 7} y={14}>
          <div
            style={{
              fontFamily: fonts.display,
              fontWeight: 600,
              fontSize: 38,
              color: color.ink,
              marginTop: i === 0 ? 26 : 18,
              letterSpacing: "-0.01em",
            }}
          >
            {item}
          </div>
        </Reveal>
      ))}
    </div>
  );
};

export const TechStack: React.FC = () => (
  <AbsoluteFill style={{ padding: "150px 160px 0" }}>
    <Eyebrow text={tech.eyebrow} />
    <SceneHeading text={tech.heading} />
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 32, marginTop: 80 }}>
      {tech.groups.map((g, i) => (
        <Column key={g.label} group={g} index={i} />
      ))}
    </div>
  </AbsoluteFill>
);
