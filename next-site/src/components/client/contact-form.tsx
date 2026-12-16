"use client";

import { ArrowRight, Check, CircleCheck, Copy, LoaderCircle, Mail } from "lucide-react";
import { useId, useRef, useState } from "react";
import { cn } from "@/lib/site";

/*
 * Delivers to the owner's inbox through Web3Forms (https://web3forms.com).
 * The access key is public by design: it can only send mail to the inbox it
 * was created for. Without a key (or if sending fails) the visitor gets explicit
 * choices instead: Gmail, Outlook, their email app, or copying the message.
 * A bare mailto: link silently does nothing on machines with no mail app set up.
 */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";
const MESSAGE_MAX = 1000;

const reasons = [
  "A full-time remote role",
  "A contract or freelance project",
  "Migrating a legacy codebase",
  "Just saying hello",
];

type Field = "reason" | "name" | "email" | "message";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;
type Status = { kind: "idle" | "sending" | "sent" | "compose"; failed?: boolean };

const empty: Values = { reason: "", name: "", email: "", message: "" };

function composeLinks(to: string, subject: string, body: string) {
  const s = encodeURIComponent(subject);
  const b = encodeURIComponent(body);
  return {
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${s}&body=${b}`,
    outlook: `https://outlook.live.com/mail/0/deeplink/compose?to=${encodeURIComponent(to)}&subject=${s}&body=${b}`,
    app: `mailto:${to}?subject=${s}&body=${b}`,
  };
}

function validate(v: Values): Errors {
  const errors: Errors = {};
  if (!v.reason) errors.reason = "Choose a reason for reaching out.";
  if (!v.name.trim()) errors.name = "Name is required.";
  else if (v.name.trim().length < 2) errors.name = "Name needs at least 2 characters.";
  if (!v.email.trim()) errors.email = "Email is required so I can reply.";
  else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email.trim()))
    errors.email = "Enter a valid email address, like jane@company.com.";
  if (!v.message.trim()) errors.message = "Message is required.";
  else if (v.message.trim().length < 20) errors.message = "Add a little more detail: at least 20 characters.";
  return errors;
}

const inputClass =
  "w-full rounded-lg border bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-subtle transition-colors focus:border-accent focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-accent/25";

export function ContactForm({ email, ownerName }: { email: string; ownerName: string }) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<Values>(empty);
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [copied, setCopied] = useState(false);

  const errors = validate(values);
  const subject = `Portfolio: ${values.reason || "Hello"}, from ${values.name.trim()}`;
  const body = `Hi ${ownerName},\n\n${values.message.trim()}\n\nThanks,\n${values.name.trim()}\n${values.email.trim()}`;
  const links = composeLinks(email, subject, body);

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(`To: ${email}\nSubject: ${subject}\n\n${body}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }
  const showError = (f: Field) => (touched[f] ? errors[f] : undefined);
  const fid = (f: Field) => `${id}-${f}`;

  function update(f: Field, value: string) {
    setValues((v) => ({ ...v, [f]: value }));
    if (status.kind === "compose") setStatus({ kind: "idle" });
  }

  function fieldProps(f: Field) {
    const error = showError(f);
    return {
      id: fid(f),
      name: f,
      value: values[f],
      onBlur: () => setTouched((t) => ({ ...t, [f]: true })),
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? `${fid(f)}-error` : undefined,
      className: cn(inputClass, error ? "border-warn" : "border-line-strong"),
    };
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.kind === "sending") return;

    setTouched({ reason: true, name: true, email: true, message: true });
    const firstInvalid = (Object.keys(empty) as Field[]).find((f) => errors[f]);
    if (firstInvalid) {
      document.getElementById(fid(firstInvalid))?.focus();
      return;
    }

    if (!ACCESS_KEY) {
      setStatus({ kind: "compose" });
      return;
    }

    const data = new FormData(event.currentTarget);
    data.append("access_key", ACCESS_KEY);
    data.append("subject", subject);
    data.append("from_name", "Portfolio contact form");
    data.append("replyto", values.email.trim());

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      const json = (await res.json()) as { success?: boolean };
      if (!res.ok || !json.success) throw new Error("not sent");
      setStatus({ kind: "sent" });
      requestAnimationFrame(() => sentRef.current?.focus());
    } catch {
      setStatus({ kind: "compose", failed: true });
    }
  }

  function reset() {
    setValues(empty);
    setTouched({});
    setStatus({ kind: "idle" });
    requestAnimationFrame(() => document.getElementById(fid("reason"))?.focus());
  }

  if (status.kind === "sent") {
    return (
      <div
        ref={sentRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col items-start gap-3 rounded-xl border border-accent-line bg-surface p-7 outline-none"
      >
        <CircleCheck size={28} className="text-accent" aria-hidden="true" />
        <h3 className="text-lg font-semibold tracking-tight">Message sent</h3>
        <p className="text-sm text-muted">Thanks for reaching out. I&apos;ll reply to {values.email.trim()} soon.</p>
        <button type="button" onClick={reset} className="mt-2 text-sm font-medium text-accent hover:underline">
          Send another message
        </button>
      </div>
    );
  }

  const label = "mb-1.5 flex items-baseline justify-between text-sm font-medium";
  const req = (
    <span aria-hidden="true" className="text-warn">
      {" "}
      *
    </span>
  );
  const errorText = (f: Field) =>
    showError(f) ? (
      <p id={`${fid(f)}-error`} className="mt-1.5 text-xs text-warn">
        {showError(f)}
      </p>
    ) : null;

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-labelledby={`${id}-title`}
      className="rounded-xl border border-line bg-surface p-6 sm:p-7"
    >
      <h3 id={`${id}-title`} className="text-lg font-semibold tracking-tight">
        Send me a message
      </h3>
      <p className="mt-1 text-xs text-subtle">
        Fields marked <span className="text-warn">*</span> are required.
      </p>

      <div className="mt-6 grid gap-5">
        <div>
          <label htmlFor={fid("reason")} className={label}>
            <span>Reason for reaching out{req}</span>
          </label>
          <select {...fieldProps("reason")} onChange={(e) => update("reason", e.target.value)} required>
            <option value="" disabled>
              Choose one…
            </option>
            {reasons.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          {errorText("reason")}
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={fid("name")} className={label}>
              <span>Your name{req}</span>
            </label>
            <input
              {...fieldProps("name")}
              onChange={(e) => update("name", e.target.value)}
              type="text"
              autoComplete="name"
              placeholder="Jane Smith"
              maxLength={80}
              required
            />
            {errorText("name")}
          </div>
          <div>
            <label htmlFor={fid("email")} className={label}>
              <span>Your email{req}</span>
            </label>
            <input
              {...fieldProps("email")}
              onChange={(e) => update("email", e.target.value)}
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="jane@company.com"
              maxLength={120}
              required
            />
            {errorText("email")}
          </div>
        </div>

        <div>
          <label htmlFor={fid("message")} className={label}>
            <span>Message{req}</span>
            <span
              aria-hidden="true"
              className={cn("font-mono text-[11px] font-normal", values.message.length > 900 ? "text-warn" : "text-subtle")}
            >
              {values.message.length} / {MESSAGE_MAX}
            </span>
          </label>
          <textarea
            {...fieldProps("message")}
            onChange={(e) => update("message", e.target.value)}
            rows={5}
            maxLength={MESSAGE_MAX}
            placeholder="A line or two about the role or project"
            required
          />
          {errorText("message")}
        </div>

        {/* Spam trap: hidden from people, filled in by bots, rejected by Web3Forms. */}
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

        <div role="status" aria-live="polite" className="text-sm empty:hidden">
          {status.kind === "compose" ? (
            <div className="rounded-lg border border-accent-line bg-accent-soft p-4">
              <p className="font-medium text-fg">
                {status.failed ? "The message didn't send from here." : "Your message is ready."} Choose how to send it:
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={links.gmail}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-fg px-3.5 py-1.5 font-medium text-bg hover:bg-fg/85"
                >
                  <Mail size={14} aria-hidden="true" />
                  Open in Gmail
                </a>
                <a
                  href={links.outlook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3.5 py-1.5 text-fg hover:bg-surface"
                >
                  Open in Outlook
                </a>
                <a
                  href={links.app}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3.5 py-1.5 text-fg hover:bg-surface"
                >
                  Email app
                </a>
                <button
                  type="button"
                  onClick={copyMessage}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3.5 py-1.5 text-fg hover:bg-surface"
                >
                  {copied ? <Check size={14} className="text-accent" aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  {copied ? "Copied" : "Copy message"}
                </button>
              </div>
              <p className="mt-3 text-xs text-muted">
                Or write to <span className="font-mono text-fg">{email}</span> from any email account.
              </p>
            </div>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={status.kind === "sending"}
          aria-busy={status.kind === "sending"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-fg/85 disabled:opacity-70 sm:w-fit"
        >
          {status.kind === "sending" ? (
            <>
              <LoaderCircle size={15} className="animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              Send message
              <ArrowRight size={15} aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
