"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Send,
  Sparkles,
} from "lucide-react";
import { EditorialMask } from "@/components/ui/EditorialMask";
import { SyncedReveal } from "@/components/ui/SyncedReveal";
import { SyncedTextGroup } from "@/components/ui/SyncedTextGroup";
import { PROFILE } from "@/data/profile";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field: "name" | "email" | "message", val: string): string | undefined {
  const trimmed = val.trim();
  if (field === "name") {
    if (trimmed.length < 2) return "Enter your name (at least 2 characters).";
    if (trimmed.length > 100) return "Name must be 100 characters or fewer.";
  }
  if (field === "email") {
    if (!EMAIL_RE.test(trimmed)) return "Enter a valid email address (for example, name@domain.com).";
  }
  if (field === "message") {
    if (trimmed.length < 10) return "Write a short message (at least 10 characters).";
    if (trimmed.length > 3000) return "Message must be 3000 characters or fewer.";
  }
  return undefined;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [status, setStatus] = useState<{
    mode: "delivered" | "mailto_fallback";
    message: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const handleCopyDraft = async () => {
    try {
      const subjectLine = form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`;
      const text = `To: ${PROFILE.email}\nSubject: ${subjectLine}\nFrom: ${form.name.trim()} <${form.email.trim()}>\n\n${form.message.trim()}`;
      await navigator.clipboard.writeText(text);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  const handleBlur = (field: "name" | "email" | "message") => {
    const err = validateField(field, form[field]);
    setFieldErrors((prev) => ({ ...prev, [field]: err }));
  };

  const buildMailtoHref = () => {
    const subj = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subj}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setStatus(null);

    const nextErrors: FieldErrors = {
      name: validateField("name", form.name),
      email: validateField("email", form.email),
      message: validateField("message", form.message),
    };
    setFieldErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as {
        ok: boolean;
        mode?: "delivered" | "mailto_fallback";
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setServerError(data.error || "Could not submit form. Please email directly.");
        return;
      }

      setStatus({
        mode: data.mode ?? "mailto_fallback",
        message: data.message ?? "Submission validated.",
      });

      if (data.mode === "delivered") {
        setForm({ name: "", email: "", subject: "", message: "", website: "" });
        setFieldErrors({});
      }
    } catch {
      setServerError("Network error while validating form. Please email directly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative flex min-h-[100dvh] flex-col justify-between px-5 pt-24 pb-10 sm:px-8 sm:pt-28 lg:px-14"
      style={{ paddingBottom: "max(2.5rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="max-w-4xl">
          <SyncedTextGroup>
            <p
              data-animate-text
              className="font-mono font-semibold text-[var(--accent-ice)] editorial-label"
            >
              04 / FUTURE — CLOSING FRAME
            </p>
          </SyncedTextGroup>
          <h2 className="mt-4 font-display font-bold text-white editorial-h2">
            <EditorialMask
              lines={["HAVE AN IDEA?", "LET'S BUILD SOMETHING", "EXTRAORDINARY."]}
            />
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          {/* Direct Channels */}
          <SyncedReveal delay={0.05} className="lg:col-span-5 flex flex-col gap-4">
            <SyncedTextGroup className="glass-panel rounded-3xl p-6">
              <span
                data-animate-text
                className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-ice)]"
              >
                Direct Email
              </span>
              <a
                data-animate-text
                href={`mailto:${PROFILE.email}`}
                className="mt-2 flex min-h-[44px] items-center gap-2.5 font-display text-base font-semibold text-white hover:text-[var(--accent-ice)] break-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)] sm:text-lg"
              >
                <Mail className="h-5 w-5 shrink-0 text-[var(--accent-ice)]" />
                <span>{PROFILE.email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-[var(--accent-ice)]/50 hover:text-[var(--accent-ice)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[var(--accent-ice)]" />
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>
            </SyncedTextGroup>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel group flex min-h-[72px] items-center justify-between rounded-3xl p-6 transition-all hover:-translate-y-0.5 hover:border-[var(--accent-ice)]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)]"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[var(--accent-ice)]">
                  <Github className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-base font-semibold text-white">
                    GitHub
                  </p>
                  <p className="font-mono text-xs text-[var(--ink-muted)]">
                    github.com/mohammedaffanali
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-[var(--accent-ice)] transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel group flex min-h-[72px] items-center justify-between rounded-3xl p-6 transition-all hover:-translate-y-0.5 hover:border-[var(--accent-violet-soft)]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)]"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[var(--accent-violet-soft)]">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-base font-semibold text-white">
                    LinkedIn
                  </p>
                  <p className="font-mono text-xs text-[var(--ink-muted)]">
                    Mohammed Affan Ali
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-[var(--accent-violet-soft)] transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>

            <div className="glass-panel-subtle flex items-center gap-3 rounded-2xl px-4 py-3 text-xs text-[var(--ink-muted)]">
              <FileText className="h-4 w-4 shrink-0 text-[var(--accent-ice)]" />
              <span>
                Resume available upon direct request via email or LinkedIn.
              </span>
            </div>
          </SyncedReveal>

          {/* Validated Contact Form with Blur & Submit Validation + aria-live */}
          <SyncedReveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <div className="flex items-center gap-2 font-mono text-xs text-[var(--accent-ice)] uppercase tracking-wider">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Start a Conversation</span>
              </div>

              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
                className="hidden"
                aria-hidden="true"
              />

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs text-[var(--ink-secondary)]"
                  >
                    Your Name
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    type="text"
                    required
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? "contact-name-err" : undefined}
                    value={form.name}
                    onBlur={() => handleBlur("name")}
                    onChange={(e) => {
                      const v = e.target.value;
                      setForm((f) => ({ ...f, name: v }));
                      if (fieldErrors.name) {
                        setFieldErrors((prev) => ({ ...prev, name: validateField("name", v) }));
                      }
                    }}
                    placeholder="Ada Lovelace"
                    className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-obsidian/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--accent-ice)] ${
                      fieldErrors.name ? "border-rose-400" : "border-white/15"
                    }`}
                  />
                  {fieldErrors.name && (
                    <p id="contact-name-err" className="mt-1.5 text-xs text-rose-300">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs text-[var(--ink-secondary)]"
                  >
                    Email Address
                  </label>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    type="email"
                    required
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? "contact-email-err" : undefined}
                    value={form.email}
                    onBlur={() => handleBlur("email")}
                    onChange={(e) => {
                      const v = e.target.value;
                      setForm((f) => ({ ...f, email: v }));
                      if (fieldErrors.email) {
                        setFieldErrors((prev) => ({ ...prev, email: validateField("email", v) }));
                      }
                    }}
                    placeholder="you@domain.com"
                    className={`mt-1.5 min-h-[44px] w-full rounded-xl border bg-obsidian/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--accent-ice)] ${
                      fieldErrors.email ? "border-rose-400" : "border-white/15"
                    }`}
                  />
                  {fieldErrors.email && (
                    <p id="contact-email-err" className="mt-1.5 text-xs text-rose-300">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs text-[var(--ink-secondary)]"
                >
                  Subject (Optional)
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  placeholder="Collaboration, Hackathon, or AI/Software Build"
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-white/15 bg-obsidian/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--accent-ice)]"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-[var(--ink-secondary)]"
                >
                  Message
                </label>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  rows={4}
                  required
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? "contact-message-err" : undefined}
                  value={form.message}
                  onBlur={() => handleBlur("message")}
                  onChange={(e) => {
                    const v = e.target.value;
                    setForm((f) => ({ ...f, message: v }));
                    if (fieldErrors.message) {
                      setFieldErrors((prev) => ({
                        ...prev,
                        message: validateField("message", v),
                      }));
                    }
                  }}
                  placeholder="Tell me about the idea or problem you'd like to build together..."
                  className={`mt-1.5 w-full rounded-xl border bg-obsidian/80 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[var(--accent-ice)] ${
                    fieldErrors.message ? "border-rose-400" : "border-white/15"
                  }`}
                />
                {fieldErrors.message && (
                  <p id="contact-message-err" className="mt-1.5 text-xs text-rose-300">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {/* aria-live region for accessible status announcements */}
              <div aria-live="polite" aria-atomic="true">
                {serverError && (
                  <p
                    role="alert"
                    className="mt-4 rounded-xl border border-rose-400/40 bg-rose-500/15 px-4 py-2.5 text-xs text-rose-200"
                  >
                    {serverError}
                  </p>
                )}

                {status && (
                  <div
                    role="status"
                    className="mt-4 rounded-xl border border-[var(--accent-ice)]/40 bg-[var(--accent-blue)]/10 px-4 py-3 text-xs text-white"
                  >
                    <p>{status.message}</p>
                    {status.mode === "mailto_fallback" && (
                      <div className="mt-2.5 flex flex-wrap items-center gap-2.5">
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-white px-4 py-2 font-semibold text-obsidian hover:bg-[var(--accent-ice)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Open Email Client</span>
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyDraft}
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-4 py-2 font-medium text-white transition-colors hover:border-[var(--accent-ice)]/50 hover:text-[var(--accent-ice)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)]"
                        >
                          {copiedDraft ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" />
                              <span>Copied Draft</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>Copy Message &amp; Email</span>
                            </>
                          )}
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                  Validated via <span className="text-white">/api/contact</span> with email fallback
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-7 py-3 text-xs font-bold tracking-[0.14em] text-obsidian uppercase transition-colors hover:bg-[var(--accent-ice)] disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ice)]"
                >
                  <Send className="h-4 w-4" />
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                </button>
              </div>
            </form>
          </SyncedReveal>
        </div>
      </div>

      {/* Footer with Subtle Animated Signature */}
      <footer className="mx-auto mt-20 w-full max-w-6xl border-t border-white/10 pt-8">
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-[var(--ink-muted)] sm:flex-row">
          <div>
            <p className="text-[var(--ink-secondary)]">
              &copy; {new Date().getFullYear()} {PROFILE.fullName} —{" "}
              <span className="font-mono text-[var(--accent-ice)]">{PROFILE.brand}</span>
            </p>
            <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">
              {PROFILE.brandTagline} • {PROFILE.location}
            </p>
          </div>

          <motion.svg
            width="136"
            height="42"
            viewBox="0 0 136 42"
            fill="none"
            aria-label="Affan stylized signature"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <motion.path
              d="M12 31C16 18 22 9 27 9C31 9 30 28 32 30C34 32 41 18 47 16C52 14 48 29 53 28C58 27 63 14 69 14C73 14 70 28 75 27C81 26 85 18 91 18C96 18 95 27 101 26C106 25 112 22 124 22"
              stroke="url(#sigGrad)"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
            />
            <defs>
              <linearGradient id="sigGrad" x1="12" y1="20" x2="124" y2="20" gradientUnits="userSpaceOnUse">
                <stop stopColor="#8fc3e6" />
                <stop offset="1" stopColor="#a78bfa" />
              </linearGradient>
            </defs>
          </motion.svg>
        </div>
      </footer>
    </section>
  );
}
