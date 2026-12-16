import { Check } from "lucide-react";
import { Diagram } from "@/components/diagrams/diagram";
import { Section, TagList, Text } from "@/components/ui/primitives";
import { caseStudies, moreWork } from "@/content/profile";
import type { CaseStudy } from "@/content/types";
import { confirmed } from "@/lib/site";

function SubHeading({ children }: { children: string }) {
  return <h4 className="mb-3 font-mono text-[11px] tracking-wider text-subtle uppercase">{children}</h4>;
}

function CaseStudyArticle({ study, index }: { study: CaseStudy; index: number }) {
  const number = String(index + 1).padStart(2, "0");
  const titleId = `case-${study.slug}`;
  const decisions = confirmed(study.decisions, (d) => d.decision);

  return (
    <article aria-labelledby={titleId} className="grid gap-10 border-t border-line py-14 first:border-t-0 first:pt-0 md:py-20 lg:grid-cols-12">
      {/* Summary column stays in view while the detail scrolls. */}
      <div className="reveal lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
        <p className="font-mono text-xs text-subtle">
          <span className="text-accent">{number}</span> · {study.kicker}
        </p>
        <h3 id={titleId} className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-balance">
          {study.title}
        </h3>
        <p className="mt-4 text-pretty text-muted">{study.summary}</p>

        <div className="mt-6 rounded-lg border border-line bg-surface p-4">
          <p className="text-3xl font-semibold tracking-[-0.04em] text-accent tabular-nums">{study.metric.value}</p>
          <p className="mt-1 text-sm text-muted">{study.metric.label}</p>
        </div>

        <dl className="mt-6 grid grid-cols-[5rem_1fr] gap-y-2 font-mono text-xs">
          <dt className="text-subtle">org</dt>
          <dd>{study.org}</dd>
          <dt className="text-subtle">period</dt>
          <dd>{study.period}</dd>
          <dt className="text-subtle">status</dt>
          <dd className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
            {study.status}
          </dd>
        </dl>
        <div className="mt-6">
          <TagList items={study.stack} label="Technologies" />
        </div>
      </div>

      <div className="space-y-10 lg:col-span-8">
        <div className="reveal">
          <SubHeading>The problem</SubHeading>
          <p className="text-lg leading-relaxed text-pretty">{study.problem}</p>
        </div>

        <div className="reveal">
          <Diagram spec={study.diagram} />
        </div>

        <div className="reveal">
          <SubHeading>Constraints</SubHeading>
          <ul className="space-y-2 text-muted">
            {confirmed(study.constraints).map((c) => (
              <li key={c} className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-line-strong" />
                <span>
                  <Text>{c}</Text>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal">
          <SubHeading>Decisions & trade-offs</SubHeading>
          <ol className="grid gap-3">
            {decisions.map((d, i) => (
              <li key={d.decision} className="rounded-lg border border-line bg-surface p-5">
                <p className="flex gap-3 font-medium">
                  <span className="font-mono text-xs leading-6 text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span>{d.decision}</span>
                </p>
                <p className="mt-2 pl-8 text-sm text-muted">{d.why}</p>
                {d.tradeoff ? (
                  <p className="mt-3 ml-8 border-l-2 border-warn/50 pl-3 text-sm text-muted">
                    <span className="font-mono text-[11px] tracking-wider text-warn uppercase">Trade-off </span>
                    {d.tradeoff}
                  </p>
                ) : null}
              </li>
            ))}
          </ol>
        </div>

        <div className="reveal grid gap-10 sm:grid-cols-2">
          <div>
            <SubHeading>My contribution</SubHeading>
            <ul className="space-y-2 text-sm text-muted">
              {confirmed(study.role).map((r) => (
                <li key={r} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-line-strong" />
                  <span>
                    <Text>{r}</Text>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SubHeading>Outcome</SubHeading>
            <ul className="space-y-2 text-sm">
              {confirmed(study.outcomes).map((o) => (
                <li key={o} className="flex gap-2.5">
                  <Check size={15} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    <Text>{o}</Text>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {study.note ? (
          <p className="reveal rounded-lg border border-dashed border-line-strong px-4 py-3 text-sm text-muted">{study.note}</p>
        ) : null}
      </div>
    </article>
  );
}

export function Work() {
  return (
    <Section
      id="work"
      index="01"
      eyebrow="Selected work"
      title="Case studies: the problem, the decisions and what shipped."
      intro="Four systems I built or led, chosen because each one turned on an engineering decision, not just a feature list."
    >
      <div>
        {caseStudies.map((study, i) => (
          <CaseStudyArticle key={study.slug} study={study} index={i} />
        ))}
      </div>

      <div className="mt-8 border-t border-line pt-14">
        <h3 className="reveal mb-8 font-mono text-xs tracking-wider text-subtle uppercase">Also shipped</h3>
        <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line md:grid-cols-2">
          {moreWork.map((item) => (
            <li key={item.title} className="flex flex-col gap-3 bg-bg p-6 transition-colors hover:bg-surface">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h4 className="font-medium tracking-tight">{item.title}</h4>
                <p className="font-mono text-[11px] text-subtle">
                  {item.org} · {item.years}
                </p>
              </div>
              <p className="text-sm text-pretty text-muted">{item.description}</p>
              <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
                {item.metric ? (
                  <span className="rounded-md bg-accent-soft px-2 py-0.5 font-mono text-[11px] leading-5 text-accent">
                    {item.metric}
                  </span>
                ) : null}
                <TagList items={item.stack} label="Technologies" />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
