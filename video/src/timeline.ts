import timeline from "./content/timeline.json";

export type SceneId = "intro" | "journey" | "tech" | "build" | "projects" | "closing";

export const FPS = timeline.fps;
export const TRANSITION = Math.round(timeline.transitionSeconds * FPS);

export const sceneFrames = (id: SceneId) => {
  const s = timeline.scenes.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown scene ${id}`);
  return Math.round(s.seconds * FPS);
};

// Global start frame of each scene, accounting for transition overlap.
export const sceneStart = (id: SceneId) => {
  let t = 0;
  for (const s of timeline.scenes) {
    if (s.id === id) return t;
    t += Math.round(s.seconds * FPS) - TRANSITION;
  }
  throw new Error(`Unknown scene ${id}`);
};

export const totalFrames =
  timeline.scenes.reduce((sum, s) => sum + Math.round(s.seconds * FPS), 0) -
  TRANSITION * (timeline.scenes.length - 1);

export { timeline };
