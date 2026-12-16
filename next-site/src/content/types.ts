/**
 * Shapes for all portfolio content. The content itself lives in ./profile.ts.
 *
 * Any string starting with "[EDIT:" is a placeholder for a fact that still
 * needs confirming. Placeholders show in `npm run dev` and are dropped from the
 * production build (see components/ui/edit.tsx).
 */

export type Link = { label: string; href: string };

export type Highlight = {
  value: string;
  label: string;
  source: string;
};

export type DiagramNode = {
  title: string;
  detail?: string;
  /** "core" = the system I built; "locked" = something deliberately held fixed. */
  tone?: "default" | "core" | "locked" | "muted";
};

export type DiagramLayer = {
  label: string;
  nodes: DiagramNode[];
  /** Render the nodes as a before → after transition instead of siblings. */
  transition?: boolean;
};

export type LayerDiagramSpec = {
  kind: "layers";
  caption: string;
  layers: DiagramLayer[];
};

export type PipelineDiagramSpec = {
  kind: "pipeline";
  caption: string;
  trigger: DiagramNode[];
  criticalPath: { label: string; nodes: DiagramNode[] };
  sideEffect: { label: string; nodes: DiagramNode[]; note: string };
};

export type DiagramSpec = LayerDiagramSpec | PipelineDiagramSpec;

export type Decision = {
  decision: string;
  why: string;
  tradeoff?: string;
};

export type CaseStudy = {
  slug: string;
  title: string;
  kicker: string;
  org: string;
  period: string;
  status: string;
  summary: string;
  metric: { value: string; label: string };
  problem: string;
  constraints: string[];
  decisions: Decision[];
  role: string[];
  outcomes: string[];
  stack: string[];
  diagram: DiagramSpec;
  note?: string;
};

export type MoreWorkItem = {
  title: string;
  org: string;
  years: string;
  description: string;
  metric?: string;
  stack: string[];
};

export type SkillGroup = {
  title: string;
  evidence: string;
  items: string[];
};

export type Role = {
  title: string;
  company: string;
  location: string;
  period: string;
  scope: string;
  /** Headline bullets: portfolio and résumé. */
  points: string[];
  /** Extra depth shown only in the CV. */
  detail?: string[];
  stack: string[];
};

export type Principle = {
  title: string;
  body: string;
  evidence: string;
};

export type Repo = {
  name: string;
  description: string;
  language: string;
  href: string;
};

export type Recognition = {
  kind: string;
  title: string;
  detail: string;
  href?: string;
};
