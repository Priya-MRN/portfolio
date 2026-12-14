import { Composition } from "remotion";
import { PortfolioVideo } from "./Video";
import { FPS, totalFrames, timeline } from "./timeline";

export const Root: React.FC = () => (
  <>
    <Composition
      id="Portfolio"
      component={PortfolioVideo}
      durationInFrames={totalFrames}
      fps={FPS}
      width={timeline.width}
      height={timeline.height}
      defaultProps={{ captions: true }}
    />
    <Composition
      id="PortfolioClean"
      component={PortfolioVideo}
      durationInFrames={totalFrames}
      fps={FPS}
      width={timeline.width}
      height={timeline.height}
      defaultProps={{ captions: false }}
    />
  </>
);
