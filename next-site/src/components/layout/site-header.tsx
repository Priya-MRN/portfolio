import { FileText } from "lucide-react";
import { SiteNav } from "@/components/client/site-nav";
import { ThemeToggle } from "@/components/client/theme-toggle";
import { nav, person } from "@/content/profile";
import { withBase } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-bg/80 backdrop-blur-md supports-[backdrop-filter]:bg-bg/70">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="group flex items-center gap-2.5" aria-label={`${person.name}, back to top`}>
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-md border border-line-strong font-mono text-xs font-semibold tracking-tight transition-colors group-hover:border-accent group-hover:text-accent"
          >
            {person.initials}
          </span>
          <span className="hidden text-sm font-medium tracking-tight lg:inline">{person.name}</span>
        </a>

        <div className="flex items-center gap-2">
          <SiteNav links={nav} />
          <a
            href={withBase("/resume/")}
            className="hidden items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-sm text-muted transition-colors hover:border-line-strong hover:text-fg sm:inline-flex"
          >
            <FileText size={14} aria-hidden="true" />
            Résumé
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-10 font-mono text-xs text-subtle sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © {year} {person.name}
        </p>
        <p>Built with Next.js, TypeScript and Tailwind CSS · statically exported</p>
        <span className="flex gap-4">
          <a href={withBase("/resume/")} className="text-muted hover:text-fg">
            Résumé
          </a>
          <a href={withBase("/cv/")} className="text-muted hover:text-fg">
            Full CV
          </a>
        </span>
        <a href="#top" className="text-muted hover:text-fg">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
