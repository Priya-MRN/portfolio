import { Html5Audio, Sequence, interpolate, staticFile, useVideoConfig } from "remotion";
import { timeline, sceneStart, type SceneId } from "../timeline";

// Music and voiceover are optional: set file names in content/timeline.json
// (files go in public/audio/). Nothing plays until you do.
export const AudioLayer: React.FC = () => {
  const { durationInFrames, fps } = useVideoConfig();
  const { music } = timeline;
  const hasVoice = timeline.scenes.some((s) => s.voiceover);
  const base = hasVoice ? music.volumeUnderVoiceover : music.volume;
  const fade = Math.round(music.fadeSeconds * fps);

  return (
    <>
      {music.src ? (
        <Html5Audio
          src={staticFile(`audio/${music.src}`)}
          volume={(f) =>
            interpolate(f, [0, fade, durationInFrames - fade, durationInFrames], [0, base, base, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          }
        />
      ) : null}
      {timeline.scenes.map((s) =>
        s.voiceover ? (
          <Sequence key={s.id} from={sceneStart(s.id as SceneId)} layout="none">
            <Html5Audio src={staticFile(`audio/${s.voiceover}`)} />
          </Sequence>
        ) : null,
      )}
    </>
  );
};
