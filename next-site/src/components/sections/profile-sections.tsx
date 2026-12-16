import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/brand-icons";
import { ExternalLink, Section, TagList, Text } from "@/components/ui/primitives";
import { education, principles, recognition, repos, roles, skillGroups, social } from "@/content/profile";
import { cn, confirmed } from "@/lib/site";

export function Expertise() {
  return (
    <Section
      id="expertise"
      index="02"
      eyebrow="Technical expertise"
      title="Strongest on the backend, comfortable across the stack."
      intro="Grouped by the kind of engineering work, with one line on where each set has been used in production. No ratings, just where I've used them."
    >
      <ul className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
        {skillGroups.map((group) => (
          <li key={group.title} className="reveal flex flex-col gap-4 bg-bg p-6 transition-colors hover:bg-surface">
            <div>
              <h3 className="font-medium tracking-tight">{group.title}</h3>
              <p className="mt-1.5 text-sm text-muted">
                <span aria-hidden="true" className="font-mono text-accent">
                  ↳{" "}
                </span>
                {group.evidence}
              </p>
            </div>
            <TagList items={group.items} label={`${group.title} skills`} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Experience() {
  return (
    <Section
      id="experience"
      index="03"
      eyebrow="Experience"
      title="Nearly seven years of production engineering."
      intro="From owning one module of a school ERP to owning three production products end to end for a remote Australian team."
    >
      <ol className="relative">
        {roles.map((role) => {
          const isBreak = role.points.length === 0;
          return (
            <li key={`${role.company}-${role.period}`} className="reveal grid gap-4 border-t border-line py-10 first:border-t-0 first:pt-0 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-3">
                <p className="font-mono text-xs text-fg">{role.period}</p>
                <p className="mt-1 font-mono text-[11px] text-subtle">{role.location}</p>
              </div>
              <div className={cn("md:col-span-9", isBreak && "text-muted")}>
                <h3 className={cn("tracking-tight", isBreak ? "text-base font-medium" : "text-xl font-semibold")}>
                  {role.title}
                  <span className="font-normal text-muted"> · {role.company}</span>
                </h3>
                <p className={cn("mt-2 max-w-3xl text-pretty", isBreak ? "text-sm" : "text-muted")}>{role.scope}</p>
                {role.points.length > 0 ? (
                  <ul className="mt-5 max-w-3xl space-y-2.5 text-[15px]">
                    {role.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span aria-hidden="true" className="mt-[11px] h-px w-3 shrink-0 bg-accent" />
                        <span className="text-pretty">{point}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {role.stack.length > 0 ? (
                  <div className="mt-5">
                    <TagList items={role.stack} label="Technologies used" />
                  </div>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>

      <div className="reveal mt-4 grid gap-4 rounded-xl border border-line bg-surface p-6 md:grid-cols-12 md:gap-8">
        <p className="font-mono text-xs text-subtle md:col-span-3">Education · {education.years}</p>
        <div className="md:col-span-9">
          <p className="font-medium">{education.degree}</p>
          <p className="mt-1 text-sm text-muted">{education.school}</p>
          <p className="mt-3 font-mono text-[11px] text-subtle">Languages: {education.languages}</p>
        </div>
      </div>
    </Section>
  );
}

export function Approach() {
  const shownPrinciples = confirmed(principles, (p) => p.body);
  return (
    <Section
      id="approach"
      index="04"
      eyebrow="Engineering leadership"
      title="How I work on a team."
      intro="The habits behind the projects above, each tied to something that actually shipped."
    >
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        {shownPrinciples.map((p, i) => (
          <li
            key={p.title}
            className={cn(
              "reveal flex flex-col rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent-line",
              // Five cards: 2 wide + 3 narrow, so the grid has no empty slot.
              shownPrinciples.length === 5 && i < 2 ? "lg:col-span-3" : "lg:col-span-2",
              shownPrinciples.length === 5 && i === 4 && "md:col-span-2 lg:col-span-2",
            )}
          >
            <h3 className="font-medium tracking-tight">{p.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-pretty text-muted">
              <Text>{p.body}</Text>
            </p>
            <p className="mt-5 border-t border-line pt-4 font-mono text-[11px] leading-5 text-subtle">
              <span className="text-accent">evidence → </span>
              <Text>{p.evidence}</Text>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function OpenSource() {
  return (
    <Section
      id="open-source"
      index="05"
      eyebrow="Open source & recognition"
      title="Side projects and certifications."
      intro="Public repositories from outside work, and recognition you can check yourself."
    >
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h3 className="mb-4 font-mono text-xs tracking-wider text-subtle uppercase">Public repositories</h3>
          <ul className="grid gap-3">
            {repos.map((repo) => (
              <li key={repo.name} className="reveal">
                <ExternalLink
                  href={repo.href}
                  className="group flex items-start gap-4 rounded-xl border border-line bg-surface p-5 transition-colors hover:border-line-strong"
                >
                  <GithubIcon size={18} className="mt-0.5 shrink-0 text-muted" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-mono text-sm font-medium">
                      {repo.name}
                      <ArrowUpRight
                        size={14}
                        aria-hidden="true"
                        className="text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      />
                    </span>
                    <span className="mt-1.5 block text-sm text-pretty text-muted">{repo.description}</span>
                    <span className="mt-3 block font-mono text-[11px] text-subtle">{repo.language}</span>
                  </span>
                </ExternalLink>
              </li>
            ))}
          </ul>
          <ExternalLink href={social.github.href} className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
            All repositories on GitHub
            <ArrowUpRight size={14} aria-hidden="true" />
          </ExternalLink>
        </div>

        <div className="lg:col-span-5">
          <h3 className="mb-4 font-mono text-xs tracking-wider text-subtle uppercase">Recognition</h3>
          <ul className="divide-y divide-line rounded-xl border border-line bg-surface">
            {recognition.map((item) => {
              const body = (
                <>
                  <span className="block font-mono text-[10px] tracking-wider text-subtle uppercase">{item.kind}</span>
                  <span className="mt-1 flex items-center gap-1.5 text-sm font-medium">
                    {item.title}
                    {item.href ? <ArrowUpRight size={13} aria-hidden="true" className="text-subtle group-hover:text-accent" /> : null}
                  </span>
                  <span className="mt-0.5 block text-sm text-muted">{item.detail}</span>
                </>
              );
              return (
                <li key={item.title}>
                  {item.href ? (
                    <ExternalLink href={item.href} className="group block px-5 py-4 transition-colors hover:bg-surface-2">
                      {body}
                      <span className="sr-only"> (opens certificate)</span>
                    </ExternalLink>
                  ) : (
                    <div className="px-5 py-4">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </Section>
  );
}
