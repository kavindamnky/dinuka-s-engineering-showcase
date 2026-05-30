import { useEffect, useState } from "react";

const SECTIONS = ["about", "skills", "projects", "education", "contact"];

export function Navbar() {
  const [active, setActive] = useState("about");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? "bg-background/85 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl flex items-center justify-between px-6 py-4">
        <a href="#home" className="font-display font-bold text-lg tracking-tight">
          DN<span className="text-primary">.</span>
        </a>
        <ul className="hidden md:flex items-center gap-1 text-sm">
          {SECTIONS.map((s) => (
            <li key={s}>
              <a
                href={`#${s}`}
                className={`px-3 py-2 rounded-full capitalize transition-colors ${
                  active === s
                    ? "text-primary bg-primary-soft"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {s}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
