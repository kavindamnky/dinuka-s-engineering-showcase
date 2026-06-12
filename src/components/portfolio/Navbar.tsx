import { useEffect, useRef, useState } from "react";

const SECTIONS = ["about", "projects", "education", "skills", "contact"];

/** Smoothly scrolls to a section by id */
function scrollToSection(id: string) {
  const el = id === "home" ? document.body : document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Navbar() {
  const [active, setActive] = useState("about");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Refs for the nav links — used to position the sliding indicator pill
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const pillRef = useRef<HTMLSpanElement>(null);

  // Trigger mount animation
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 80);
    return () => clearTimeout(t);
  }, []);

  // Scroll shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active section via IntersectionObserver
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

  // Move the pill indicator to the active link
  useEffect(() => {
    const pill = pillRef.current;
    const activeLink = linkRefs.current[active];
    if (!pill || !activeLink) return;

    const navEl = activeLink.closest("ul");
    if (!navEl) return;

    const navRect = navEl.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();

    pill.style.left = `${linkRect.left - navRect.left}px`;
    pill.style.width = `${linkRect.width}px`;
  }, [active, mounted]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-black/30 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto max-w-6xl flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "home")}
          className={`font-display font-bold text-lg tracking-tight text-white transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
          }`}
        >
          Dinuka Nirman<span className="text-emerald-400">.</span>
        </a>

        {/* Desktop nav */}
        <ul className="relative hidden md:flex items-center gap-1 text-sm text-white">
          {/* Sliding pill background */}
          <span
            ref={pillRef}
            className="absolute top-0 h-full rounded-full bg-emerald-400/10 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] pointer-events-none"
            aria-hidden
          />

          {SECTIONS.map((s, i) => (
            <li key={s}>
              <a
                ref={(el) => { linkRefs.current[s] = el; }}
                href={`#${s}`}
                onClick={(e) => handleNavClick(e, s)}
                className={`relative px-3 py-2 rounded-full capitalize transition-all duration-300 ${
                  mounted
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-2"
                } ${
                  active === s
                    ? "text-emerald-400"
                    : "text-white/70 hover:text-white"
                }`}
                style={{ transitionDelay: mounted ? "0ms" : `${i * 60 + 100}ms` }}
                aria-current={active === s ? "page" : undefined}
              >
                {/* Hover underline */}
                <span className="absolute inset-x-3 bottom-1 h-px bg-emerald-400 scale-x-0 transition-transform duration-300 origin-left group-hover:scale-x-100" />
                {s}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
          className={`md:hidden flex flex-col justify-center gap-[5px] w-8 h-8 p-1 transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
          }`}
        >
          <span
            className={`block h-[2px] bg-white rounded-full transition-all duration-300 origin-center ${
              menuOpen ? "rotate-45 translate-y-[7px]" : ""
            }`}
          />
          <span
            className={`block h-[2px] bg-white rounded-full transition-all duration-300 ${
              menuOpen ? "opacity-0 scale-x-0" : ""
            }`}
          />
          <span
            className={`block h-[2px] bg-white rounded-full transition-all duration-300 origin-center ${
              menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        } bg-black/60 backdrop-blur-xl border-t border-white/10`}
      >
        <ul className="flex flex-col px-6 py-4 gap-1">
          {SECTIONS.map((s, i) => (
            <li key={s}>
              <a
                href={`#${s}`}
                onClick={(e) => handleNavClick(e, s)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl capitalize text-sm font-medium transition-all duration-200 ${
                  active === s
                    ? "text-emerald-400 bg-emerald-400/10"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                }`}
                style={{
                  transitionDelay: menuOpen ? `${i * 40}ms` : "0ms",
                  transform: menuOpen ? "translateX(0)" : "translateX(-8px)",
                  opacity: menuOpen ? 1 : 0,
                }}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
                    active === s ? "bg-emerald-400" : "bg-white/30"
                  }`}
                />
                {s}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}