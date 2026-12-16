import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { profile } from "../content/profile";
import { color, fonts } from "../theme";
import { Reveal, Typewriter, Words, useReveal } from "../components/Reveal";

export const Intro: React.FC = () => {
  const f = useCurrentFrame();
  // A slow push-in for the whole scene.
  const scale = interpolate(f, [0, 240], [1.04, 1], { extrapolateRight: "clamp" });
  const rule = interpolate(f, [70, 110], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Portrait rises in after the name, then drifts slowly.
  const photo = useReveal(40, 36);
  const drift = interpolate(f, [0, 240], [0, -14]);

  return (
    <AbsoluteFill style={{ transform: `scale(${scale})` }}>
    <div
      style={{
        position: "absolute",
        right: 150,
        top: "50%",
        width: 520,
        height: 650,
        marginTop: -325,
        borderRadius: 28,
        padding: 10,
        background: `linear-gradient(155deg, ${color.violet}, #1b1030 75%)`,
        boxShadow: "0 40px 90px -30px rgba(124,44,255,0.55)",
        opacity: photo,
        transform: `translateY(${(1 - photo) * 40 + drift}px) rotate(${(1 - photo) * 3}deg)`,
        filter: `blur(${(1 - photo) * 10}px)`,
      }}
    >
      <Img
        src={staticFile("profile.jpg")}
        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%", borderRadius: 20, display: "block" }}
      />
    </div>
    <AbsoluteFill style={{ padding: "0 780px 0 180px", justifyContent: "center" }}>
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
          fontSize: 132,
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
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 32 }}>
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
    </AbsoluteFill>
  );
};
