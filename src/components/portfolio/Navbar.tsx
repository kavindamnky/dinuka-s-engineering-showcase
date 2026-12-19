import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useScrollSection } from "./ScrollContext";

export const NAV_SECTIONS = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const { activeSection } = useScrollSection();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Main"
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl px-3 pl-4 transition-all duration-500 ${
          scrolled || menuOpen
            ? "border border-line bg-panel/75 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)] backdrop-blur-xl"
            : "border border-transparent"
        }`}
      >
        <a href="#top" className="flex items-center gap-2.5 font-semibold tracking-tight text-text">
          <span
            aria-hidden
            className="flex size-8 items-center justify-center rounded-lg bg-signal font-mono text-[13px] font-bold text-[#14100a]"
          >
            DN
          </span>
          <span className="hidden sm:inline">Dinuka Nirman</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_SECTIONS.map((s) => {
            const active = activeSection === s.id;
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={active ? "true" : undefined}
                  className={`rounded-lg px-3.5 py-2 text-[15px] transition-colors ${
                    active ? "bg-white/[0.07] text-text" : "text-dim hover:text-text"
                  }`}
                >
                  {s.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="hidden h-10 items-center rounded-xl bg-signal px-4 text-[15px] font-semibold text-[#14100a] transition hover:brightness-110 md:inline-flex"
          >
            Hire me
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex size-11 items-center justify-center rounded-xl text-text md:hidden"
          >
            {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="mx-auto mt-2 max-w-6xl rounded-2xl border border-line bg-panel/95 p-3 backdrop-blur-xl md:hidden"
      >
        <ul>
          {NAV_SECTIONS.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center justify-between rounded-xl px-4 py-4 text-xl font-medium ${
                  activeSection === s.id ? "bg-white/[0.06] text-text" : "text-dim"
                }`}
              >
                {s.label}
                {activeSection === s.id && (
                  <span aria-hidden className="size-2 rounded-full bg-signal" />
                )}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          onClick={() => setMenuOpen(false)}
          className="mt-2 flex h-14 items-center justify-center rounded-xl bg-signal text-lg font-semibold text-[#14100a]"
        >
          Hire me
        </a>
      </div>
    </header>
  );
}
