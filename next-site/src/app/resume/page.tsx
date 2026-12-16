import type { Metadata } from "next";
import { Bullets, DocHeader, DocSection, DocShell, PortfolioNote, portfolioDisplay, RoleEntry } from "@/components/document/doc";
import { certifications, documentFiles, resumeSummary, skillLines } from "@/content/documents";
import { caseStudies, education, person, roles } from "@/content/profile";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: `Résumé | ${person.name}`,
  description: `Résumé of ${person.name}, backend-focused full-stack software engineer.`,
  alternates: { canonical: "./" },
};

export default function ResumePage() {
  return (
    <DocShell kind="resume" pdfHref={documentFiles.resume.href} pdfName={documentFiles.resume.filename}>
      <DocHeader title="Résumé" />

      <DocSection title="Professional summary">
        <p className="text-pretty">{resumeSummary}</p>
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
          <RoleEntry key={`${role.company}-${role.period}`} role={role} />
        ))}
      </DocSection>

      <DocSection title="Featured case studies" className="break-inside-avoid">
        <ul className="space-y-0.5">
          {caseStudies.map((s) => (
            <li key={s.slug}>
              <a href={`${siteUrl}/#case-${s.slug}`} className="font-semibold hover:underline">
                {s.title}
              </a>
              <span className="text-[#55555c]">: {s.metric.value} {s.metric.label}.</span>
            </li>
          ))}
        </ul>
      </DocSection>

      <DocSection title="Certifications & awards" className="break-inside-avoid">
        <Bullets
          items={[
            ...certifications.slice(0, 3).map((c) => `${c.title}: ${c.detail}`),
            "HackerRank SQL (Intermediate and Basic), JavaScript (Basic), Problem Solving (Basic); GeeksforGeeks × OpenAI Build with Codex.",
          ]}
        />
      </DocSection>

      <DocSection title="Education" className="break-inside-avoid">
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
        Case studies with architecture diagrams:{" "}
        <a href={`${siteUrl}/`} className="font-semibold text-[#0b6b5b] underline">
          {portfolioDisplay}
        </a>{" "}
        · Full CV:{" "}
        <a href={`${siteUrl}/cv/`} className="font-semibold text-[#0b6b5b] underline">
          {portfolioDisplay}/cv
        </a>
      </PortfolioNote>
    </DocShell>
  );
}
