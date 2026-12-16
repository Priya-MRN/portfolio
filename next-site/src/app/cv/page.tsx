import type { Metadata } from "next";
import { Bullets, DocHeader, DocSection, DocShell, PortfolioNote, portfolioDisplay, RoleEntry } from "@/components/document/doc";
import { certifications, cvSummary, documentContact, documentFiles, keyAchievements, otherProjects, skillLines } from "@/content/documents";
import { caseStudies, education, moreWork, person, repos, roles } from "@/content/profile";
import { isPlaceholder, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: `Curriculum Vitae | ${person.name}`,
  description: `Detailed CV of ${person.name}: experience, case studies, projects and certifications.`,
  alternates: { canonical: "./" },
};

const real = (items: string[]) => items.filter((i) => !isPlaceholder(i));

export default function CvPage() {
  return (
    <DocShell kind="cv" pdfHref={documentFiles.cv.href} pdfName={documentFiles.cv.filename}>
      <DocHeader title="Curriculum Vitae" />

      <DocSection title="Profile">
        <p className="text-pretty">{cvSummary}</p>
      </DocSection>

      <DocSection title="Key achievements">
        <Bullets items={keyAchievements} />
      </DocSection>

      <DocSection title="Technical skills">
        <dl className="grid grid-cols-[8.5rem_1fr] gap-x-3 gap-y-0.5 text-[9.5pt]">
          {skillLines.map(([k, v]) => (
            <div key={k} className="contents">
              <dt className="font-semibold">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </DocSection>

      <DocSection title="Professional experience">
        {roles.map((role) => (
          <RoleEntry key={`${role.company}-${role.period}`} role={role} withDetail />
        ))}
      </DocSection>

      <DocSection title="Selected case studies">
        {caseStudies.map((s) => (
          <article key={s.slug} className="mt-2.5 break-inside-avoid first:mt-0">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="font-semibold">
                <a href={`${siteUrl}/#case-${s.slug}`} className="hover:underline">
                  {s.title}
                </a>
              </h3>
              <p className="text-[9pt] whitespace-nowrap text-[#55555c]">
                {s.org} · {s.status}
              </p>
            </div>
            <p className="text-[8.5pt] text-[#55555c] italic">{s.stack.join(", ")}</p>
            <dl className="mt-1 grid grid-cols-[5.5rem_1fr] gap-x-2 gap-y-0.5 text-[9.5pt]">
              <dt className="font-semibold">Problem</dt>
              <dd>{s.problem}</dd>
              <dt className="font-semibold">Decisions</dt>
              <dd>{s.decisions.map((d) => d.decision).join(" ")}</dd>
              <dt className="font-semibold">Outcome</dt>
              <dd>{real(s.outcomes).join(" ")}</dd>
            </dl>
          </article>
        ))}
      </DocSection>

      <DocSection title="Other projects">
        <ul className="space-y-0.5 text-[9.5pt]">
          {moreWork.map((m) => (
            <li key={m.title}>
              <span className="font-semibold">{m.title}</span>
              <span className="text-[#55555c]"> ({m.org})</span>: {m.description}
            </li>
          ))}
          {otherProjects.map(([title, text]) => (
            <li key={title}>
              <span className="font-semibold">{title}</span>: {text}
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection title="Open source" className="break-inside-avoid">
        <ul className="space-y-0.5 text-[9.5pt]">
          {repos.map((r) => (
            <li key={r.name}>
              <a href={r.href} className="font-semibold hover:underline">
                github.com/Priya-MRN/{r.name}
              </a>
              <span className="text-[#55555c]"> ({r.language})</span>: {r.description}
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection title="Certifications & awards" className="break-inside-avoid">
        <ul className="space-y-0.5 text-[9.5pt]">
          {certifications.map((c) => (
            <li key={c.title}>
              <span className="font-semibold">{c.title}</span>: {c.detail}
              {c.href ? (
                <>
                  {" "}
                  <a href={c.href} className="text-[#0b6b5b] hover:underline">
                    {c.href.includes("hackerrank.com") ? c.href.replace(/^https:\/\/www\./, "") : "view certificate"}
                  </a>
                </>
              ) : null}
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection title="Education & languages" className="break-inside-avoid">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <p>
            <span className="font-semibold">{education.degree}</span>
            <span className="text-[#55555c]">, {education.school}</span>
          </p>
          <p className="text-[9pt] font-medium">{education.years}</p>
        </div>
        <p className="mt-1 text-[9pt]">
          <span className="font-semibold">Languages:</span> {education.languages}
        </p>
      </DocSection>

      <PortfolioNote>
        Portfolio with interactive case studies:{" "}
        <a href={`${siteUrl}/`} className="font-semibold text-[#0b6b5b] underline">
          {portfolioDisplay}
        </a>{" "}
        · Profile also on{" "}
        <a href={documentContact.olibr} className="underline">
          Olibr
        </a>
        . References available on request.
      </PortfolioNote>
    </DocShell>
  );
}
