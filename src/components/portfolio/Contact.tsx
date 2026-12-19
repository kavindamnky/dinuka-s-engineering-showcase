import { useState, type FormEvent } from "react";
import { Check, Copy, Linkedin, Phone } from "lucide-react";

const EMAIL = "Adv.dinuka@gmail.com";
const PHONE_DISPLAY = "+94 72 174 1038";
const PHONE_HREF = "tel:+94721741038";
const LINKEDIN = "https://linkedin.com/in/dinuka-nirman-32b288229";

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

  // There is no mail server behind this site, so the form hands the message to
  // the visitor's own email app instead of pretending to send it.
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
    <section id="contact" className="bg-ink py-20 text-paper md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div aria-hidden className="hazard-stripe mb-10 h-2 w-24" />
        <div className="grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-6">
            <h2 className="font-wide text-[clamp(2rem,5vw,3.25rem)] font-extrabold leading-[1.02]">
              Let's build something
            </h2>
            <p className="mt-5 max-w-[32rem] text-lg leading-relaxed text-paper/75">
              Internships, freelance hardware or CAD work, or a robotics idea you want to test.
              Email is the fastest way to reach me.
            </p>

            <div className="mt-10">
              <a
                href={`mailto:${EMAIL}`}
                className="break-all font-wide text-[clamp(1.35rem,3.4vw,2rem)] font-bold text-hazard underline decoration-hazard/40 underline-offset-[6px] hover:decoration-hazard"
              >
                {EMAIL}
              </a>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex h-11 items-center gap-2 rounded-sm border border-paper/40 px-4 text-[15px] transition-colors hover:border-paper"
                >
                  {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                  <span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span>
                </button>
              </div>
            </div>

            <ul className="mt-10 space-y-1 border-t border-paper/20 pt-6 text-[17px]">
              <li>
                <a
                  href={PHONE_HREF}
                  className="flex min-h-12 items-center gap-3 text-paper/90 hover:text-hazard"
                >
                  <Phone className="size-5 text-paper/60" />
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={LINKEDIN}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-12 items-center gap-3 text-paper/90 hover:text-hazard"
                >
                  <Linkedin className="size-5 text-paper/60" />
                  LinkedIn profile
                </a>
              </li>
            </ul>
          </div>

          <form onSubmit={onSubmit} className="space-y-5 md:col-span-6">
            <div>
              <label htmlFor="c-name" className="block text-[15px] text-paper/75">
                Your name
              </label>
              <input
                id="c-name"
                name="name"
                autoComplete="name"
                required
                className="mt-2 h-12 w-full rounded-sm border border-paper/30 bg-paper/5 px-4 text-[17px] text-paper outline-none placeholder:text-paper/35 focus:border-hazard"
              />
            </div>
            <div>
              <label htmlFor="c-message" className="block text-[15px] text-paper/75">
                Message
              </label>
              <textarea
                id="c-message"
                name="message"
                rows={6}
                required
                placeholder="What are you working on?"
                className="mt-2 w-full resize-y rounded-sm border border-paper/30 bg-paper/5 px-4 py-3 text-[17px] text-paper outline-none placeholder:text-paper/35 focus:border-hazard"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-14 w-full items-center justify-center rounded-sm bg-hazard px-7 text-base font-semibold text-ink transition-colors hover:bg-[#ffcd2e] sm:w-auto"
            >
              Write the email
            </button>
            <p className="text-[14px] text-paper/55">
              This opens your email app with your message filled in, ready to send.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
