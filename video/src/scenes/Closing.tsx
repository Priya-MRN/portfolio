import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { closing, profile } from "../content/profile";
import { color, fonts } from "../theme";
import { Reveal, Words } from "../components/Reveal";

export const Closing: React.FC = () => {
  const f = useCurrentFrame();
  const rule = interpolate(f, [100, 140], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const out = interpolate(f, [270, 300], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ padding: "0 180px", justifyContent: "center", opacity: out }}>
      <Words
        text={closing.line}
        delay={6}
        stagger={5}
        style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 130, lineHeight: 1, letterSpacing: "-0.025em", color: color.ink }}
      />
      <Reveal delay={36}>
        <div style={{ fontFamily: fonts.serif, fontStyle: "italic", fontWeight: 300, fontSize: 44, color: color.soft, marginTop: 34, maxWidth: 1300 }}>
          {closing.sub}
        </div>
      </Reveal>
      <div
        style={{
          height: 2,
          width: 1560 * rule,
          margin: "70px 0 56px",
          background: `linear-gradient(90deg, ${color.violet}, ${color.green}, ${color.orange})`,
        }}
      />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.9fr", gap: 60, alignItems: "start" }}>
        <Reveal delay={110}>
          <Img
            src={staticFile("profile.jpg")}
            style={{
              width: 140, height: 140, borderRadius: "50%", objectFit: "cover", objectPosition: "50% 30%",
              border: `3px solid ${color.violet}`, display: "block", marginBottom: 26,
            }}
          />
          <div style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 54, color: color.ink }}>{profile.name}</div>
          <div style={{ fontFamily: fonts.mono, fontSize: 26, color: color.violet, marginTop: 12 }}>{profile.title}</div>
        </Reveal>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {closing.links.map((l, i) => (
            <Reveal key={l.label} delay={122 + i * 8} y={14}>
              <div style={{ display: "flex", gap: 24, fontFamily: fonts.mono, fontSize: 26 }}>
                <span style={{ color: color.slate, width: 150, flex: "none" }}>{l.label}</span>
                <span style={{ color: color.ink }}>{l.value}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
