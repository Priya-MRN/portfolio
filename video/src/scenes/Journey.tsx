import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { journey } from "../content/profile";
import { color, fonts } from "../theme";
import { Eyebrow, SceneHeading } from "../components/Eyebrow";
import { Reveal } from "../components/Reveal";

const FIRST = 36;
const STEP = 26;

export const Journey: React.FC = () => {
  const f = useCurrentFrame();
  const n = journey.steps.length;
  const draw = interpolate(f, [FIRST - 10, FIRST + STEP * (n - 1) + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ padding: "150px 160px 0" }}>
      <Eyebrow text={journey.eyebrow} tint={color.orange} />
      <SceneHeading text={journey.heading} />

      <div style={{ position: "relative", marginTop: 110, height: 260 }}>
        <div style={{ position: "absolute", top: 11, left: 0, right: 0, height: 2, background: color.line }} />
        <div
          style={{
            position: "absolute",
            top: 11,
            left: 0,
            height: 2,
            width: `${draw * 100}%`,
            background: `linear-gradient(90deg, ${color.green}, ${color.violet})`,
          }}
        />
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${n}, 1fr)`, gap: 28 }}>
          {journey.steps.map((s, i) => (
            <Reveal key={s.when} delay={FIRST + i * STEP} y={20}>
              <div
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 999,
                  background: i === 0 ? color.green : i === n - 1 ? color.violet : color.bg,
                  border: `2px solid ${i === 0 ? color.green : color.violet}`,
                }}
              />
              <div style={{ fontFamily: fonts.mono, fontSize: 24, color: color.slate, marginTop: 28 }}>{s.when}</div>
              <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 34, lineHeight: 1.15, color: color.ink, marginTop: 10 }}>
                {s.role}
              </div>
              <div style={{ fontFamily: fonts.serif, fontStyle: "italic", fontSize: 28, color: color.soft, marginTop: 8 }}>{s.where}</div>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal delay={290} duration={30}>
        <div
          style={{
            marginTop: 90,
            maxWidth: 1350,
            paddingLeft: 36,
            borderLeft: `3px solid ${color.orange}`,
            fontFamily: fonts.serif,
            fontStyle: "italic",
            fontWeight: 300,
            fontSize: 46,
            lineHeight: 1.3,
            color: color.soft,
          }}
        >
          {journey.quote}
        </div>
      </Reveal>
    </AbsoluteFill>
  );
};
