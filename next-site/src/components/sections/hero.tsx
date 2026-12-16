import { ArrowRight, Download, FileText, Mail } from "lucide-react";
import Image from "next/image";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { buttonStyles, ExternalLink } from "@/components/ui/primitives";
import { highlights, person, social } from "@/content/profile";
import { withBase } from "@/lib/site";

const facts: Array<[string, string]> = [
  ["experience", "~7 years in production"],
  ["focus", "Backend · APIs · payments · CI/CD"],
  ["stack", "PHP · Laravel · Node.js · MySQL"],
  ["based_in", person.location],
  ["timezone", person.timezone],
  ["works_with", "Remote teams in Australia"],
];

export function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden">
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-5 pt-32 pb-20 sm:px-8 md:pt-40 md:pb-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 font-mono text-[11px] text-muted">
              <span aria-hidden="true" className="status-dot size-1.5 rounded-full bg-accent" />
              {person.availability}
            </p>

            <h1 className="mt-7">
              <span className="block text-base font-medium text-fg">
                {person.name}
                <span className="font-normal text-muted"> · {person.designation}</span>
              </span>
              <span className="mt-5 block max-w-[17ch] text-[2.15rem] leading-[1.04] font-semibold tracking-[-0.04em] text-balance sm:text-5xl lg:max-w-[19ch] lg:text-[3.6rem]">
                {person.headline}
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-pretty text-muted">{person.summary}</p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href="#work" className={buttonStyles.primary}>
                Read the case studies
                <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a href={withBase(person.resume.href)} download={person.resume.filename} className={buttonStyles.secondary}>
                <Download size={15} aria-hidden="true" />
                Download résumé
              </a>
              <a href={withBase("/cv/")} className={buttonStyles.ghost}>
                <FileText size={15} aria-hidden="true" />
                Full CV
              </a>
              <span className="flex items-center gap-1 sm:ml-2">
                <ExternalLink href={social.github.href} className={buttonStyles.ghost} aria-label="GitHub profile">
                  <GithubIcon />
                </ExternalLink>
                <ExternalLink href={social.linkedin.href} className={buttonStyles.ghost} aria-label="LinkedIn profile">
                  <LinkedinIcon />
                </ExternalLink>
                <a href={`mailto:${person.email}`} className={buttonStyles.ghost} aria-label="Send an email">
                  <Mail size={16} aria-hidden="true" />
                </a>
              </span>
            </div>
          </div>

          <aside aria-label="At a glance" className="lg:col-span-4 lg:pt-14">
            <div className="rounded-xl border border-line bg-surface/80 backdrop-blur-sm">
              <div className="flex items-center gap-3 border-b border-line p-4">
                <Image
                  src={withBase(person.photo.src)}
                  alt={`Portrait of ${person.name}`}
                  width={person.photo.width}
                  height={person.photo.height}
                  loading="eager"
                  sizes="56px"
                  className="size-14 rounded-lg object-cover object-[50%_30%]"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{person.name}</p>
                  <p className="font-mono text-[11px] text-muted">~/profile.yml</p>
                </div>
              </div>
              <dl className="divide-y divide-line font-mono text-xs">
                {facts.map(([key, value]) => (
                  <div key={key} className="grid grid-cols-[6.5rem_1fr] gap-2 px-4 py-2.5">
                    <dt className="text-subtle">{key}</dt>
                    <dd className="text-fg">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>

        <ul aria-label="Highlights" className="mt-16 grid gap-px overflow-hidden rounded-xl border border-line bg-line md:mt-20 md:grid-cols-3">
          {highlights.map((h) => (
            <li key={h.label} className="bg-bg p-6 transition-colors hover:bg-surface">
              <p className="text-4xl font-semibold tracking-[-0.04em] tabular-nums">{h.value}</p>
              <p className="mt-3 text-sm text-pretty text-muted">{h.label}</p>
              <p className="mt-4 font-mono text-[11px] text-subtle">{h.source}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
