import { ArrowLeft, Download } from "lucide-react";
import type { ReactNode } from "react";
import { PrintButton } from "@/components/client/print-button";
import { documentContact } from "@/content/documents";
import { person, social } from "@/content/profile";
import type { Role } from "@/content/types";
import { cn, siteUrl, withBase } from "@/lib/site";

/*
 * Shared building blocks for the résumé and CV. The page is always "paper"
 * (light, A4 width), whatever the site theme, and prints to a clean PDF.
 */

export const portfolioDisplay = siteUrl.replace(/^https?:\/\//, "");

export function DocShell({
  kind,
  pdfHref,
  pdfName,
  children,
}: {
  kind: "resume" | "cv";
  pdfHref: string;
  pdfName: string;
  children: ReactNode;
}) {
  const tab = (href: string, label: string, active: boolean) => (
    <a
      href={withBase(href)}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-full px-3 py-1.5 transition-colors",
        active ? "bg-[#18181b] text-white" : "text-[#55555c] hover:text-[#111113]",
      )}
    >
      {label}
    </a>
  );

  return (
    <div className="doc min-h-dvh bg-[#e9e9e4] text-[#111113] print:bg-white">
      <div className="sticky top-0 z-10 border-b border-[#d6d6cf] bg-[#e9e9e4]/90 backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-[210mm] flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm">
          <a href={withBase("/")} className="inline-flex items-center gap-1.5 text-[#55555c] hover:text-[#111113]">
            <ArrowLeft size={15} aria-hidden="true" />
            Portfolio
          </a>
          <nav aria-label="Documents" className="flex items-center gap-1 rounded-full border border-[#d6d6cf] bg-white p-0.5">
            {tab("/resume/", "Résumé", kind === "resume")}
            {tab("/cv/", "Full CV", kind === "cv")}
          </nav>
          <div className="flex items-center gap-2">
            <PrintButton />
            <a
              href={withBase(pdfHref)}
              download={pdfName}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#18181b] px-3.5 py-1.5 font-medium text-white hover:bg-[#33333a]"
            >
              <Download size={14} aria-hidden="true" />
              PDF
            </a>
          </div>
        </div>
      </div>

      <main
        id="main"
        className="mx-auto my-6 max-w-[210mm] bg-white px-[14mm] py-[13mm] text-[10pt] leading-[1.45] shadow-[0_1px_3px_rgba(0,0,0,0.08),0_12px_40px_-12px_rgba(0,0,0,0.18)] print:m-0 print:max-w-none print:p-0 print:shadow-none"
      >
        {children}
      </main>
    </div>
  );
}

export function DocHeader({ title }: { title: string }) {
  const lines: Array<Array<[string, string]>> = [
    [
      [`mailto:${person.email}`, person.email],
      [`tel:${documentContact.phone.replace(/\s/g, "")}`, documentContact.phone],
      [siteUrl + "/", portfolioDisplay],
    ],
    [
      [social.linkedin.href, "linkedin.com/in/priyadharshini-arumugam-a43973229"],
      [social.github.href, "github.com/Priya-MRN"],
    ],
  ];
  return (
    <header className="border-b-2 border-[#111113] pb-3 text-center">
      <h1 className="text-[22pt] leading-tight font-semibold tracking-[-0.02em]">{person.name}</h1>
      <p className="mt-0.5 text-[10.5pt] font-medium text-[#0b6b5b]">{documentContact.headline}</p>
      <p className="sr-only">{title}</p>
      <p className="mt-1.5 text-[8.5pt] text-[#55555c]">{documentContact.location}</p>
      {lines.map((line) => (
        <p key={line[0][0]} className="mt-0.5 text-[8.5pt] text-[#33333a]">
          {line.map(([href, label], i) => (
            <span key={href} className="whitespace-nowrap">
              {i > 0 ? (
                <span aria-hidden="true" className="mx-2 text-[#a1a1a9]">
                  |
                </span>
              ) : null}
              <a href={href} className="hover:underline">
                {label}
              </a>
            </span>
          ))}
        </p>
      ))}
    </header>
  );
}

export function DocSection({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  return (
    <section className={cn("mt-4", className)}>
      <h2 className="mb-1.5 border-b border-[#cfcfc8] pb-0.5 text-[9.5pt] font-semibold tracking-[0.08em] uppercase break-after-avoid">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Bullets({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("mt-1 list-disc space-y-0.5 pl-[1.1em] marker:text-[#85858c]", className)}>
      {items.map((item) => (
        <li key={item} className="pl-0.5">
          {item}
        </li>
      ))}
    </ul>
  );
}

export function RoleEntry({ role, withDetail = false }: { role: Role; withDetail?: boolean }) {
  const isBreak = role.points.length === 0;
  if (isBreak) {
    return (
      <p className="mt-2 text-[9pt] text-[#55555c] italic break-inside-avoid">
        <span className="font-medium not-italic">Career break, {role.period}:</span> {role.scope}
      </p>
    );
  }
  return (
    <article className="mt-2.5 first:mt-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 break-after-avoid">
        <h3 className="font-semibold">{role.title}</h3>
        <p className="text-[9pt] font-medium whitespace-nowrap">{role.period}</p>
      </div>
      <p className="text-[9pt] text-[#55555c] italic break-after-avoid">
        {role.company} · {role.location}
      </p>
      <Bullets items={withDetail ? [...role.points, ...(role.detail ?? [])] : role.points} />
    </article>
  );
}

export function PortfolioNote({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 rounded border border-[#cfe6df] bg-[#f1f8f6] px-3 py-1.5 text-center text-[8.5pt] text-[#33333a] break-inside-avoid print:bg-[#f1f8f6]">
      {children}
    </p>
  );
}
