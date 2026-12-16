import { Lock } from "lucide-react";
import type { DiagramNode, DiagramSpec, LayerDiagramSpec, PipelineDiagramSpec } from "@/content/types";
import { cn } from "@/lib/site";

/*
 * System diagrams are plain HTML (not images) so they stay sharp, reflow on
 * small screens, follow the theme, and can be read by screen readers.
 */

function Node({ node, className }: { node: DiagramNode; className?: string }) {
  const tone = node.tone ?? "default";
  return (
    <div
      className={cn(
        "relative min-w-0 rounded-lg border px-3.5 py-2.5 text-left transition-colors",
        tone === "default" && "border-line-strong bg-surface",
        tone === "core" && "border-accent bg-accent-soft shadow-[0_0_0_4px_var(--accent-soft)]",
        tone === "locked" && "border-dashed border-accent-line bg-surface-2",
        tone === "muted" && "border-line bg-transparent text-subtle",
        className,
      )}
    >
      <p
        className={cn(
          "flex items-center gap-1.5 text-sm font-medium",
          tone === "muted" ? "text-subtle line-through decoration-subtle/60" : "text-fg",
        )}
      >
        {tone === "locked" ? <Lock size={13} className="shrink-0 text-accent" aria-hidden="true" /> : null}
        {tone === "core" ? <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-accent" /> : null}
        {node.title}
      </p>
      {node.detail ? <p className="mt-0.5 font-mono text-[11px] leading-4 text-muted">{node.detail}</p> : null}
    </div>
  );
}

/** Short animated connector between layers (vertical) or nodes (horizontal on md+). */
function Connector({ direction = "down" }: { direction?: "down" | "responsive" }) {
  const vertical = (
    <svg width="12" height="28" viewBox="0 0 12 28" aria-hidden="true" className="mx-auto block">
      <line x1="6" y1="0" x2="6" y2="22" className="connector-line" />
      <path d="M2 20 L6 26 L10 20" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
    </svg>
  );
  if (direction === "down") return vertical;
  return (
    <div aria-hidden="true" className="flex shrink-0 items-center justify-center">
      <span className="md:hidden">{vertical}</span>
      <svg width="28" height="12" viewBox="0 0 28 12" className="hidden md:block">
        <line x1="0" y1="6" x2="22" y2="6" className="connector-line" />
        <path d="M20 2 L26 6 L20 10" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

function Frame({ caption, children }: { caption: string; children: React.ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-surface-2/40">
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-2.5">
        <figcaption className="font-mono text-[11px] tracking-wide text-muted">{caption}</figcaption>
        <span aria-hidden="true" className="flex gap-1">
          <span className="size-1.5 rounded-full bg-line-strong" />
          <span className="size-1.5 rounded-full bg-line-strong" />
          <span className="size-1.5 rounded-full bg-accent" />
        </span>
      </div>
      <div className="px-4 py-6 sm:px-6">{children}</div>
    </figure>
  );
}

function LayerDiagram({ spec }: { spec: LayerDiagramSpec }) {
  return (
    <Frame caption={spec.caption}>
      <ol className="flex flex-col">
        {spec.layers.map((layer, i) => (
          <li key={layer.label}>
            {i > 0 ? <Connector /> : null}
            <div className="grid items-center gap-2 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
              <p className="font-mono text-[10px] tracking-wider text-subtle uppercase">{layer.label}</p>
              {layer.transition ? (
                <div className="flex flex-col items-stretch gap-0 md:flex-row md:items-center md:gap-2">
                  {layer.nodes.map((node, n) => (
                    <div key={node.title} className="contents">
                      {n > 0 ? <Connector direction="responsive" /> : null}
                      <Node node={node} className="md:flex-1" />
                    </div>
                  ))}
                </div>
              ) : (
                <ul
                  className={cn(
                    "grid gap-2",
                    layer.nodes.length === 2 && "sm:grid-cols-2",
                    layer.nodes.length >= 3 && "grid-cols-1 sm:grid-cols-3",
                  )}
                >
                  {layer.nodes.map((node) => (
                    <li key={node.title}>
                      <Node node={node} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Frame>
  );
}

function Chain({ nodes }: { nodes: DiagramNode[] }) {
  return (
    <ol className="flex flex-col items-stretch md:flex-row md:gap-2">
      {nodes.map((node, i) => (
        <li key={node.title} className="contents">
          {i > 0 ? <Connector direction="responsive" /> : null}
          <Node node={node} className="md:flex-1" />
        </li>
      ))}
    </ol>
  );
}

function PipelineDiagram({ spec }: { spec: PipelineDiagramSpec }) {
  return (
    <Frame caption={spec.caption}>
      <div className="flex flex-col">
        <div className="md:max-w-md">
          <Chain nodes={spec.trigger} />
        </div>
        <Connector />
        <div className="grid gap-3">
          <div className="rounded-lg border-l-2 border-accent bg-surface/60 py-3 pr-3 pl-4">
            <p className="mb-2 font-mono text-[10px] tracking-wider text-accent uppercase">{spec.criticalPath.label}</p>
            <div className="md:max-w-xs">
              <Chain nodes={spec.criticalPath.nodes} />
            </div>
          </div>
          <div className="rounded-lg border-l-2 border-dashed border-line-strong bg-surface/60 py-3 pr-3 pl-4">
            <p className="mb-2 flex flex-wrap items-baseline justify-between gap-2 font-mono text-[10px] tracking-wider text-subtle uppercase">
              <span>{spec.sideEffect.label}</span>
              <span className="text-warn normal-case">{spec.sideEffect.note}</span>
            </p>
            <Chain nodes={spec.sideEffect.nodes} />
          </div>
        </div>
      </div>
    </Frame>
  );
}

export function Diagram({ spec }: { spec: DiagramSpec }) {
  return spec.kind === "pipeline" ? <PipelineDiagram spec={spec} /> : <LayerDiagram spec={spec} />;
}
