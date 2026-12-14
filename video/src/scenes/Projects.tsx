import { AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { projects, type Project } from "../content/profile";
import { color, fonts } from "../theme";
import { Chip } from "../components/Eyebrow";
import { Reveal, useReveal } from "../components/Reveal";

const tints = [color.violet, color.green, color.orange, color.green, color.violet];

const Flow: React.FC<{ steps: string[]; tint: string }> = ({ steps, tint }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "stretch" }}>
      {steps.map((s, i) => {
        const start = 26 + i * 14;
        const line = interpolate(f, [start - 8, start], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <div key={s}>
            {i > 0 ? (
              <div style={{ height: 46, display: "flex", justifyContent: "center" }}>
                <div style={{ width: 2, height: 46 * line, background: `${tint}aa` }} />
              </div>
            ) : null}
            <Reveal delay={start} y={14}>
              <div
                style={{
                  fontFamily: fonts.mono,
                  fontSize: 25,
                  textAlign: "center",
                  color: i === steps.length - 1 ? color.ink : color.soft,
                  padding: "20px 26px",
                  borderRadius: 12,
                  border: `1px solid ${i === steps.length - 1 ? tint : color.line}`,
                  background: i === steps.length - 1 ? `${tint}1f` : "rgba(21,21,42,0.7)",
                }}
              >
                {s}
              </div>
            </Reveal>
          </div>
        );
      })}
    </div>
  );
};

const Screenshot: React.FC<{ src: string }> = ({ src }) => (
  <Reveal delay={20} y={30}>
    <div style={{ borderRadius: 14, overflow: "hidden", border: `1px solid ${color.line}`, boxShadow: "0 40px 80px -30px rgba(0,0,0,0.7)" }}>
      <div style={{ height: 34, background: color.surface, display: "flex", alignItems: "center", gap: 8, paddingLeft: 16 }}>
        {[0, 1, 2].map((d) => (
          <div key={d} style={{ width: 11, height: 11, borderRadius: 99, background: color.line }} />
        ))}
      </div>
      <Img src={staticFile(`screenshots/${src}`)} style={{ display: "block", width: "100%" }} />
    </div>
  </Reveal>
);

const Label: React.FC<{ text: string; tint: string }> = ({ text, tint }) => (
  <div style={{ fontFamily: fonts.mono, fontSize: 22, color: tint, textTransform: "lowercase", marginBottom: 10 }}>{text}</div>
);

const Slide: React.FC<{ p: Project; i: number }> = ({ p, i }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const tint = tints[i % tints.length];
  const out = interpolate(f, [durationInFrames - 12, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bar = useReveal(0, 40);

  return (
    <AbsoluteFill style={{ padding: "96px 160px 0", opacity: out }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div style={{ fontFamily: fonts.mono, fontSize: 24, color: tint }}>
          // featured project {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
        </div>
        <div style={{ flex: 1, height: 1, background: color.line }}>
          <div style={{ height: 1, width: `${bar * 100}%`, background: tint }} />
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.25fr 1fr", gap: 100, marginTop: 44 }}>
        <div>
          <Reveal delay={2}>
            <div style={{ fontFamily: fonts.display, fontWeight: 800, fontSize: 80, lineHeight: 1.02, letterSpacing: "-0.02em", color: color.ink }}>
              {p.name.split(" ").map((w, k) => (
                <span key={k} style={{ whiteSpace: "nowrap" }}>{k ? " " : ""}{w}</span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={8}>
            <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 20 }}>
              <div style={{ fontFamily: fonts.serif, fontStyle: "italic", fontSize: 34, color: color.soft }}>{p.tagline}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: fonts.mono, fontSize: 22, color: color.slate }}>
                <div style={{ width: 10, height: 10, borderRadius: 99, background: color.green }} />
                {p.status}
              </div>
            </div>
          </Reveal>

          <Reveal delay={18} style={{ marginTop: 42 }}>
            <Label text="the problem" tint={tint} />
            <div style={{ fontFamily: fonts.display, fontSize: 30, lineHeight: 1.35, color: color.soft }}>{p.problem}</div>
          </Reveal>
          <Reveal delay={30} style={{ marginTop: 30 }}>
            <Label text="my contribution" tint={tint} />
            <div style={{ fontFamily: fonts.display, fontSize: 30, lineHeight: 1.35, color: color.ink }}>{p.contribution}</div>
          </Reveal>
          <Reveal delay={44} style={{ marginTop: 34 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              {p.stack.map((s) => (
                <Chip key={s} text={s} tint={tint} />
              ))}
            </div>
          </Reveal>
        </div>

        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", paddingBottom: 160 }}>
          {p.screenshot ? <Screenshot src={p.screenshot} /> : <Flow steps={p.flow} tint={tint} />}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const Projects: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const each = Math.floor(durationInFrames / projects.length);
  return (
    <AbsoluteFill>
      {projects.map((p, i) => (
        <Sequence key={p.name} from={i * each} durationInFrames={each}>
          <Slide p={p} i={i} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
