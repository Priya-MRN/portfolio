import { ArrowRight, ArrowUpRight, Download, FileText, MapPin } from "lucide-react";
import { ContactForm } from "@/components/client/contact-form";
import { CopyEmail } from "@/components/client/copy-email";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { ExternalLink } from "@/components/ui/primitives";
import { person, social } from "@/content/profile";
import { withBase } from "@/lib/site";

const linkRow =
  "group flex items-center justify-between gap-4 border-b border-line py-4 text-fg transition-colors hover:text-accent";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-12">
        <div className="reveal lg:col-span-5">
          <p className="font-mono text-xs tracking-wide text-subtle">
            <span className="text-accent">06</span> / Contact
          </p>
          <h2 id="contact-title" className="mt-6 text-4xl font-semibold tracking-[-0.04em] text-balance sm:text-[2.75rem] sm:leading-[1.05]">
            Have a backend that needs an owner?
          </h2>
          <p className="mt-5 max-w-xl text-lg text-pretty text-muted">
            I&apos;m always glad to talk about API design, subscription and billing systems, or a legacy codebase that needs a
            careful rebuild.
          </p>

          <div className="mt-10 flex flex-col gap-4">
            <a
              href={`mailto:${person.email}`}
              className="w-fit text-lg font-medium tracking-tight break-all underline decoration-line-strong underline-offset-8 transition-colors hover:decoration-accent"
            >
              {person.email}
            </a>
            <div className="flex flex-wrap items-center gap-3">
              <CopyEmail email={person.email} />
              <a
                href={withBase(person.resume.href)}
                download={person.resume.filename}
                className="inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg transition-colors hover:bg-fg/85"
              >
                <Download size={15} aria-hidden="true" />
                Download résumé (PDF)
              </a>
            </div>
          </div>

          <div className="mt-10 mb-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted">
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="status-dot size-1.5 rounded-full bg-accent" />
              {person.availability}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} aria-hidden="true" />
              {person.location} · {person.timezone}
            </span>
          </div>
          <ul className="border-t border-line">
            <li>
              <a href={withBase("/resume/")} className={linkRow}>
                <span className="flex items-center gap-3">
                  <FileText size={16} aria-hidden="true" className="text-muted group-hover:text-accent" />
                  Résumé <span className="font-mono text-xs text-subtle">2 pages</span>
                </span>
                <ArrowRight size={16} aria-hidden="true" className="text-subtle group-hover:text-accent" />
              </a>
            </li>
            <li>
              <a href={withBase("/cv/")} className={linkRow}>
                <span className="flex items-center gap-3">
                  <FileText size={16} aria-hidden="true" className="text-muted group-hover:text-accent" />
                  Full CV <span className="font-mono text-xs text-subtle">case studies & certificates</span>
                </span>
                <ArrowRight size={16} aria-hidden="true" className="text-subtle group-hover:text-accent" />
              </a>
            </li>
            <li>
              <ExternalLink href={social.linkedin.href} className={linkRow}>
                <span className="flex items-center gap-3">
                  <LinkedinIcon className="text-muted group-hover:text-accent" />
                  LinkedIn
                </span>
                <ArrowUpRight size={16} aria-hidden="true" className="text-subtle group-hover:text-accent" />
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={social.github.href} className={linkRow}>
                <span className="flex items-center gap-3">
                  <GithubIcon className="text-muted group-hover:text-accent" />
                  GitHub <span className="font-mono text-xs text-subtle">@{social.github.handle}</span>
                </span>
                <ArrowUpRight size={16} aria-hidden="true" className="text-subtle group-hover:text-accent" />
              </ExternalLink>
            </li>
            <li>
              <ExternalLink href={social.hackerrank.href} className={linkRow}>
                <span className="flex items-center gap-3">
                  <span aria-hidden="true" className="grid size-4 place-items-center font-mono text-[10px] font-bold text-muted group-hover:text-accent">
                    H
                  </span>
                  HackerRank
                </span>
                <ArrowUpRight size={16} aria-hidden="true" className="text-subtle group-hover:text-accent" />
              </ExternalLink>
            </li>
          </ul>
        </div>

        <div className="reveal lg:col-span-7">
          <ContactForm email={person.email} ownerName={person.shortName} />
        </div>
      </div>
    </section>
  );
}
