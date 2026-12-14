import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Background } from "./components/Background";
import { Captions } from "./components/Captions";
import { AudioLayer } from "./components/AudioLayer";
import { TRANSITION, sceneFrames, type SceneId } from "./timeline";
import { Intro } from "./scenes/Intro";
import { Journey } from "./scenes/Journey";
import { TechStack } from "./scenes/TechStack";
import { WhatIBuild } from "./scenes/WhatIBuild";
import { Projects } from "./scenes/Projects";
import { Closing } from "./scenes/Closing";

// Scene order. Durations come from content/timeline.json.
const SCENES: { id: SceneId; C: React.FC }[] = [
  { id: "intro", C: Intro },
  { id: "journey", C: Journey },
  { id: "tech", C: TechStack },
  { id: "build", C: WhatIBuild },
  { id: "projects", C: Projects },
  { id: "closing", C: Closing },
];

export type VideoProps = { captions: boolean };

export const PortfolioVideo: React.FC<VideoProps> = ({ captions }) => (
  <AbsoluteFill>
    <Background />
    <TransitionSeries>
      {SCENES.flatMap(({ id, C }, i) => {
        const items = [
          <TransitionSeries.Sequence key={id} durationInFrames={sceneFrames(id)}>
            <C />
          </TransitionSeries.Sequence>,
        ];
        if (i < SCENES.length - 1) {
          items.push(
            <TransitionSeries.Transition key={`${id}-t`} presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION })} />,
          );
        }
        return items;
      })}
    </TransitionSeries>
    {captions ? <Captions /> : null}
    <AudioLayer />
  </AbsoluteFill>
);
