import { useState, type FormEvent } from "react";
import { Check, Copy, Linkedin, Mail, Phone } from "lucide-react";
import { Reveal } from "./Reveal";

const EMAIL = "Adv.dinuka@gmail.com";
const PHONE_DISPLAY = "+94 72 174 1038";
const PHONE_HREF = "tel:+94721741038";
const LINKEDIN = "https://www.linkedin.com/in/dinuka-nirman-32b288229/";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  // No mail server behind this site: the form hands the message to the
  // visitor's own email app instead of pretending to send it.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = `Portfolio enquiry from ${name || "a visitor"}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(message)}`;
  };

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="relative overflow-hidden rounded-3xl panel-edge p-6 sm:p-10 lg:p-14">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-32 -top-32 size-[420px] rounded-full bg-signal/15 blur-[100px]"
          />
          <div className="relative grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <p className="flex items-center gap-3 font-mono text-[13px] text-signal">
                <span>06</span>
                <span aria-hidden className="h-px w-10 bg-signal/50" />
              </p>
              <h2 className="mt-4 text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-[1.02] text-text">
                Let's build something
              </h2>
              <p className="mt-5 max-w-[30rem] text-lg leading-relaxed text-dim">
                Internships, engineering roles, freelance CAD or 3D work, or a robotics idea you
                want to test. Email is the fastest way to reach me.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-signal px-5 font-semibold text-[#14100a] transition hover:brightness-110"
                >
                  <Mail className="size-4" /> {EMAIL}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex h-12 items-center gap-2 rounded-xl border border-line bg-white/[0.03] px-4 text-[15px] text-text transition hover:border-white/25"
                >
                  {copied ? (
                    <Check className="size-4 text-emerald-400" />
                  ) : (
                    <Copy className="size-4" />
                  )}
                  <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
                </button>
              </div>

              <ul className="mt-8 flex flex-wrap gap-3">
                <li>
                  <a
                    href={LINKEDIN}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2.5 rounded-xl border border-line px-4 text-[15px] text-text transition hover:border-white/25"
                  >
                    <Linkedin className="size-4 text-[#4c9fe0]" /> LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={PHONE_HREF}
                    className="inline-flex h-11 items-center gap-2.5 rounded-xl border border-line px-4 text-[15px] text-text transition hover:border-white/25"
                  >
                    <Phone className="size-4 text-dim" /> {PHONE_DISPLAY}
                  </a>
                </li>
              </ul>
            </div>

            <form onSubmit={onSubmit} className="space-y-4 lg:col-span-6">
              <div>
                <label htmlFor="c-name" className="block text-[15px] text-dim">
                  Your name
                </label>
                <input
                  id="c-name"
                  name="name"
                  autoComplete="name"
                  required
                  className="mt-2 h-12 w-full rounded-xl border border-line bg-void/70 px-4 text-[17px] text-text outline-none transition placeholder:text-dim/60 focus:border-signal/70"
                />
              </div>
              <div>
                <label htmlFor="c-message" className="block text-[15px] text-dim">
                  Message
                </label>
                <textarea
                  id="c-message"
                  name="message"
                  rows={6}
                  required
                  placeholder="What are you working on?"
                  className="mt-2 w-full resize-y rounded-xl border border-line bg-void/70 px-4 py-3 text-[17px] text-text outline-none transition placeholder:text-dim/60 focus:border-signal/70"
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-13 w-full items-center justify-center rounded-xl bg-text px-6 text-base font-semibold text-void transition hover:bg-white"
              >
                Write the email
              </button>
              <p className="text-[14px] text-dim">
                Opens your email app with your message filled in, ready to send.
              </p>
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
