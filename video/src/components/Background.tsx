import { AbsoluteFill, useCurrentFrame } from "remotion";
import { color } from "../theme";

// One continuous backdrop under every scene: slow-drifting soft light,
// the site's dot grid, and a vignette. No particles, no neon.
export const Background: React.FC = () => {
  const f = useCurrentFrame();
  const a = f / 300;
  const x1 = 22 + Math.sin(a) * 6;
  const y1 = 28 + Math.cos(a * 0.8) * 5;
  const x2 = 78 + Math.cos(a * 0.7) * 6;
  const y2 = 74 + Math.sin(a * 0.9) * 5;
  return (
    <AbsoluteFill style={{ backgroundColor: color.bg }}>
      <AbsoluteFill
        style={{
          background: `radial-gradient(900px circle at ${x1}% ${y1}%, rgba(124,44,255,0.20), transparent 65%),
                       radial-gradient(800px circle at ${x2}% ${y2}%, rgba(5,150,105,0.12), transparent 65%)`,
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(241,241,248,0.07) 1px, transparent 0)",
          backgroundSize: "34px 34px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      <AbsoluteFill
        style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)" }}
      />
    </AbsoluteFill>
  );
};
