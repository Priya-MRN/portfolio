import { loadFont as loadBricolage } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadNewsreader } from "@remotion/google-fonts/Newsreader";
import { loadFont as loadMono } from "@remotion/google-fonts/JetBrainsMono";

// Same type families as the portfolio site.
const display = loadBricolage("normal", { weights: ["400", "600", "700", "800"], subsets: ["latin"] });
const serif = loadNewsreader("italic", { weights: ["300", "400"], subsets: ["latin"] });
const mono = loadMono("normal", { weights: ["400", "500", "700"], subsets: ["latin"] });

export const fonts = {
  display: display.fontFamily,
  serif: serif.fontFamily,
  mono: mono.fontFamily,
};

// Dark palette taken from the site's dark theme, kept muted on purpose.
export const color = {
  bg: "#0B0B14",
  surface: "#15152A",
  line: "rgba(241,241,248,0.10)",
  ink: "#F1F1F8",
  soft: "#C7C7DA",
  slate: "#8B90A8",
  violet: "#9C7BFF",
  green: "#3FD69A",
  orange: "#D9A94E",
};

export type Accent = "violet" | "green" | "orange";
export const accent = (a: Accent) => color[a];
