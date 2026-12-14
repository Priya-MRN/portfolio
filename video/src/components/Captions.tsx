import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import captions from "../content/captions.json";
import { FPS, sceneStart, type SceneId } from "../timeline";
import { fonts } from "../theme";

const lines = captions.lines.map((l) => ({
  text: l.text,
  start: sceneStart(l.scene as SceneId) + Math.round(l.from * FPS),
  end: sceneStart(l.scene as SceneId) + Math.round(l.to * FPS),
}));

// Burned-in subtitles. Toggle with the `captions` prop on the composition.
export const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const line = lines.find((l) => f >= l.start && f < l.end);
  if (!line) return null;
  const o = interpolate(f, [line.start, line.start + 6, line.end - 6, line.end], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 48 }}>
      <div
        style={{
          opacity: o,
          maxWidth: 1640,
          textAlign: "center",
          fontFamily: fonts.display,
          fontSize: 31,
          lineHeight: 1.35,
          color: "#fff",
          background: "rgba(5,5,12,0.62)",
          padding: "10px 26px",
          borderRadius: 10,
        }}
      >
        {line.text}
      </div>
    </AbsoluteFill>
  );
};
