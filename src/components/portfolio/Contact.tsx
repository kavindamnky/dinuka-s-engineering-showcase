import { useState, type FormEvent } from "react";
import { Section } from "./Section";
import { Mail, Phone, Linkedin, Send } from "lucide-react";

const LINKS = [
  { icon: Mail, label: "Adv.dinuka@gmail.com", href: "mailto:Adv.dinuka@gmail.com" },
  { icon: Phone, label: "0721 741 038", href: "tel:0721741038" },
  {
    icon: Linkedin,
    label: "linkedin.com/in/dinuka-nirman-32b288229",
    href: "https://linkedin.com/in/dinuka-nirman-32b288229",
  },
];

export function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <Section id="contact" eyebrow="Get in touch" title="Let's build something.">
      <div className="grid lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2 space-y-4 reveal-item-left delay-100">
          {LINKS.map((l, index) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 hover:border-primary/40 hover:bg-primary-soft/30 transition group"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="size-10 rounded-lg bg-primary-soft text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition">
                <l.icon className="size-4" />
              </div>
              <span className="text-sm break-all">{l.label}</span>
            </a>
          ))}
        </div>

        <form
          onSubmit={onSubmit}
          className="lg:col-span-3 rounded-2xl border border-border bg-card p-6 md:p-8 space-y-4 reveal-item-right delay-200"
        >
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Name" name="name" placeholder="Your name" />
            <Field label="Email" name="email" type="email" placeholder="you@email.com" />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Message
            </label>
            <textarea
              name="message"
              rows={5}
              required
              placeholder="Tell me about your project..."
              className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary-glow hover:-translate-y-0.5 transition"
          >
            {sent ? (
              "Message sent ✓"
            ) : (
              <>
                Send message <Send className="size-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </Section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder: string;
}) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label}
      </label>
      <input
        type={type}
        name={name}
        required
        placeholder={placeholder}
        className="mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}
