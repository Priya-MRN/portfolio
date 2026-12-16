import type { ReactNode } from "react";
import { cn, isPlaceholder } from "@/lib/site";

/** Renders text; an "[EDIT: ...]" placeholder is shown as a highlighted note. */
export function Text({ children }: { children: string }) {
  if (!isPlaceholder(children)) return <>{children}</>;
  return (
    <mark className="rounded-sm border border-dashed border-warn/60 bg-warn/10 px-1 font-mono text-[0.85em] text-warn">
      {children}
    </mark>
  );
}

export function Section({
  id,
  index,
  eyebrow,
  title,
  intro,
  children,
  className,
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("border-t border-line", className)}>
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <header className="reveal mb-12 grid gap-6 md:mb-16 md:grid-cols-12">
          <p className="font-mono text-xs tracking-wide text-subtle md:col-span-3">
            <span className="text-accent">{index}</span>
            <span aria-hidden="true"> / </span>
            {eyebrow}
          </p>
          <div className="md:col-span-9">
            <h2 id={headingId} className="text-3xl font-semibold tracking-[-0.03em] text-balance sm:text-4xl">
              {title}
            </h2>
            {intro ? <p className="mt-4 max-w-2xl text-pretty text-muted">{intro}</p> : null}
          </div>
        </header>
        {children}
      </div>
    </section>
  );
}

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[11px] leading-5 text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function TagList({ items, label }: { items: string[]; label: string }) {
  if (items.length === 0) return null;
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}

const buttonBase =
  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 active:translate-y-px";

export const buttonStyles = {
  primary: cn(buttonBase, "bg-fg text-bg hover:bg-fg/85"),
  secondary: cn(buttonBase, "border border-line-strong text-fg hover:border-fg/60 hover:bg-surface"),
  ghost: cn(buttonBase, "px-3 text-muted hover:text-fg"),
};

export function ExternalLink({
  href,
  children,
  className,
  "aria-label": ariaLabel,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={ariaLabel}>
      {children}
    </a>
  );
}
