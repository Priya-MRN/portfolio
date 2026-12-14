import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { profile } from "../content/profile";
import { color, fonts } from "../theme";
import { Reveal, Typewriter, Words } from "../components/Reveal";

export const Intro: React.FC = () => {
  const f = useCurrentFrame();
  // A slow push-in for the whole scene.
  const scale = interpolate(f, [0, 240], [1.04, 1], { extrapolateRight: "clamp" });
  const rule = interpolate(f, [70, 110], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ padding: "0 180px", justifyContent: "center", transform: `scale(${scale})` }}>
      <Typewriter
        text={profile.prompt}
        delay={4}
        cursorColor={color.violet}
        style={{ fontFamily: fonts.mono, fontSize: 30, color: color.violet }}
      />
      <Words
        text={profile.name}
        delay={26}
        stagger={6}
        style={{
          fontFamily: fonts.display,
          fontWeight: 800,
          fontSize: 148,
          lineHeight: 1,
          letterSpacing: "-0.025em",
          color: color.ink,
          marginTop: 28,
        }}
      />
      <div
        style={{
          height: 2,
          width: 520 * rule,
          marginTop: 40,
          background: `linear-gradient(90deg, ${color.violet}, ${color.green}, ${color.orange})`,
        }}
      />
      <Reveal delay={84}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 32, marginTop: 32 }}>
          <div style={{ fontFamily: fonts.display, fontWeight: 600, fontSize: 52, color: color.ink }}>{profile.title}</div>
          <div style={{ fontFamily: fonts.mono, fontSize: 28, color: color.slate }}>{profile.stack.join("  ·  ")}</div>
        </div>
      </Reveal>
      <Reveal delay={132} duration={30}>
        <div style={{ fontFamily: fonts.serif, fontStyle: "italic", fontWeight: 300, fontSize: 60, color: color.soft, marginTop: 64 }}>
          “{profile.statement}”
        </div>
      </Reveal>
    </AbsoluteFill>
  );
};
