import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { build } from "../content/profile";
import { color, fonts } from "../theme";
import { Eyebrow, SceneHeading } from "../components/Eyebrow";
import { useReveal } from "../components/Reveal";

const tints = [color.violet, color.green, color.orange, color.violet, color.green];

const Row: React.FC<{ i: number; kind: string; example: string }> = ({ i, kind, example }) => {
  const p = useReveal(30 + i * 26, 28);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "80px 660px 1fr",
        alignItems: "baseline",
        padding: "20px 0",
        borderTop: `1px solid ${color.line}`,
        opacity: p,
        transform: `translateX(${(1 - p) * -40}px)`,
      }}
    >
      <div style={{ fontFamily: fonts.mono, fontSize: 24, color: tints[i] }}>{String(i + 1).padStart(2, "0")}</div>
      <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 40, color: color.ink }}>{kind}</div>
      <div style={{ fontFamily: fonts.serif, fontStyle: "italic", fontSize: 29, color: color.soft }}>{example}</div>
    </div>
  );
};

export const WhatIBuild: React.FC = () => {
  const f = useCurrentFrame();
  const drift = interpolate(f, [0, 360], [0, -16]);
  return (
    <AbsoluteFill style={{ padding: "130px 160px 0", transform: `translateY(${drift}px)` }}>
      <Eyebrow text={build.eyebrow} tint={color.green} />
      <SceneHeading text={build.heading} />
      <div style={{ marginTop: 54 }}>
        {build.items.map((it, i) => (
          <Row key={it.kind} i={i} kind={it.kind} example={it.example} />
        ))}
      </div>
    </AbsoluteFill>
  );
};
