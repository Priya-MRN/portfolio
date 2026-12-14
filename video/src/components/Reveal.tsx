import { spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

// Soft rise + unblur. `delay` in frames, relative to the enclosing Sequence.
export const useReveal = (delay = 0, duration = 24) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, durationInFrames: duration, config: { damping: 200 } });
};

export const Reveal: React.FC<{
  delay?: number;
  y?: number;
  duration?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ delay = 0, y = 28, duration = 24, style, children }) => {
  const p = useReveal(delay, duration);
  return (
    <div
      style={{
        opacity: p,
        transform: `translateY(${(1 - p) * y}px)`,
        filter: `blur(${interpolate(p, [0, 1], [10, 0])}px)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// Word-by-word reveal for headlines.
export const Words: React.FC<{
  text: string;
  delay?: number;
  stagger?: number;
  style?: React.CSSProperties;
}> = ({ text, delay = 0, stagger = 3, style }) => (
  <div style={{ display: "flex", flexWrap: "wrap", columnGap: "0.28em", ...style }}>
    {text.split(" ").map((w, i) => (
      <Reveal key={i} delay={delay + i * stagger} y={36}>
        <span style={{ display: "inline-block" }}>{w}</span>
      </Reveal>
    ))}
  </div>
);

export const Typewriter: React.FC<{
  text: string;
  delay?: number;
  charsPerFrame?: number;
  style?: React.CSSProperties;
  cursorColor: string;
}> = ({ text, delay = 0, charsPerFrame = 0.7, style, cursorColor }) => {
  const frame = useCurrentFrame();
  const n = Math.max(0, Math.min(text.length, Math.floor((frame - delay) * charsPerFrame)));
  const blinkOn = Math.floor(frame / 16) % 2 === 0;
  return (
    <div style={style}>
      {text.slice(0, n)}
      <span
        style={{
          display: "inline-block",
          width: "0.55em",
          height: "1em",
          marginLeft: 4,
          transform: "translateY(3px)",
          background: cursorColor,
          opacity: blinkOn ? 1 : 0,
        }}
      />
    </div>
  );
};
