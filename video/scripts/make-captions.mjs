// Exports captions.json to out/portfolio.srt and out/portfolio.vtt,
// using the same scene offsets as the video (src/timeline.ts).
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
const timeline = read("src/content/timeline.json");
const { lines } = read("src/content/captions.json");

const fps = timeline.fps;
const T = Math.round(timeline.transitionSeconds * fps);
const start = {};
let t = 0;
for (const s of timeline.scenes) {
  start[s.id] = t;
  t += Math.round(s.seconds * fps) - T;
}

const stamp = (frames, sep) => {
  const ms = Math.round((frames / fps) * 1000);
  const h = String(Math.floor(ms / 3600000)).padStart(2, "0");
  const m = String(Math.floor((ms % 3600000) / 60000)).padStart(2, "0");
  const s = String(Math.floor((ms % 60000) / 1000)).padStart(2, "0");
  return `${h}:${m}:${s}${sep}${String(ms % 1000).padStart(3, "0")}`;
};

const cues = lines.map((l) => ({
  a: start[l.scene] + Math.round(l.from * fps),
  b: start[l.scene] + Math.round(l.to * fps),
  text: l.text,
}));

const srt = cues.map((c, i) => `${i + 1}\n${stamp(c.a, ",")} --> ${stamp(c.b, ",")}\n${c.text}\n`).join("\n");
const vtt = "WEBVTT\n\n" + cues.map((c) => `${stamp(c.a, ".")} --> ${stamp(c.b, ".")}\n${c.text}\n`).join("\n");
const script = lines.map((l) => `[${l.scene}] ${l.text}`).join("\n");

mkdirSync(join(root, "out"), { recursive: true });
writeFileSync(join(root, "out/portfolio.srt"), srt);
writeFileSync(join(root, "out/portfolio.vtt"), vtt);
writeFileSync(join(root, "out/voiceover-script.txt"), script + "\n");
console.log(`Wrote ${cues.length} cues to out/portfolio.srt, out/portfolio.vtt and out/voiceover-script.txt`);
