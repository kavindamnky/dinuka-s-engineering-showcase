import { useEffect, useState } from "react";
import { Mail, Linkedin, Phone, Download, ArrowDown } from "lucide-react";

const ROLES = ["UG Mechatronic Engineer", "3D Artist", "Designer"];

export function Hero() {
  const [text, setText] = useState("");
  const [roleIdx, setRoleIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIdx];
    const speed = deleting ? 40 : 80;
    const timeout = setTimeout(() => {
      if (!deleting) {
        const next = current.slice(0, text.length + 1);
        setText(next);
        if (next === current) setTimeout(() => setDeleting(true), 1400);
      } else {
        const next = current.slice(0, text.length - 1);
        setText(next);
        if (next === "") {
          setDeleting(false);
          setRoleIdx((i) => (i + 1) % ROLES.length);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [text, deleting, roleIdx]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-primary-soft/40 via-background to-background" />

      {/* Floating contact pill */}
      <div className="absolute top-20 right-6 md:right-10 z-10 hidden sm:flex items-center gap-1 rounded-full border border-border bg-card/80 backdrop-blur px-2 py-1.5 shadow-sm">
        <a href="mailto:Adv.dinuka@gmail.com" className="p-2 rounded-full hover:bg-primary-soft hover:text-primary transition" aria-label="Email">
          <Mail className="size-4" />
        </a>
        <a href="https://linkedin.com/in/dinuka-nirman-32b288229" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full hover:bg-primary-soft hover:text-primary transition" aria-label="LinkedIn">
          <Linkedin className="size-4" />
        </a>
        <a href="tel:0721741038" className="p-2 rounded-full hover:bg-primary-soft hover:text-primary transition" aria-label="Phone">
          <Phone className="size-4" />
        </a>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary-soft px-4 py-1.5 text-xs font-medium text-primary mb-8">
          <span className="size-1.5 rounded-full bg-primary animate-pulse" />
          Available for collaborations
        </div>
        <h1 className="font-display font-bold text-5xl sm:text-7xl md:text-8xl uppercase leading-[0.95]">
          Dinuka
          <br />
          <span className="text-primary">Nirman</span>
        </h1>
        <div className="mt-8 h-8 text-lg md:text-xl text-muted-foreground font-medium">
          <span>{text}</span>
          <span className="inline-block w-[2px] h-5 bg-primary ml-1 align-middle animate-pulse" />
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary-glow hover:-translate-y-0.5 transition"
          >
            <Download className="size-4" /> Download CV
          </a>
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold hover:border-primary hover:text-primary transition"
          >
            View Projects
          </a>
        </div>
      </div>

      <a href="#about" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground animate-bounce">
        <ArrowDown className="size-5" />
      </a>
    </section>
  );
}
