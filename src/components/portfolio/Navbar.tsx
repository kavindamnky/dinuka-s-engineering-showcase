import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useScrollSection } from "./ScrollContext";

export const NAV_SECTIONS = [
  { id: "projects", label: "Projects" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const { activeSection } = useScrollSection();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll and allow Escape while the mobile menu is open.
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
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color] duration-300 ${
        scrolled || menuOpen
          ? "border-b border-rule bg-paper/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <a href="#top" className="font-wide text-[15px] font-extrabold text-ink">
          Dinuka Nirman
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_SECTIONS.map((s) => {
            const active = activeSection === s.id;
            return (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={active ? "true" : undefined}
                  className={`relative block px-3 py-2 text-[15px] transition-colors ${
                    active ? "text-ink" : "text-graphite hover:text-ink"
                  }`}
                >
                  {s.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-3 bottom-1 h-[3px] bg-hazard transition-transform duration-300 origin-left ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </a>
              </li>
            );
          })}
          <li className="ml-3">
            <a
              href="mailto:Adv.dinuka@gmail.com"
              className="inline-flex h-10 items-center rounded-sm bg-ink px-4 text-[15px] font-medium text-paper transition-colors hover:bg-blueprint"
            >
              Email me
            </a>
          </li>
        </ul>

        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="-mr-2 inline-flex size-11 items-center justify-center text-ink md:hidden"
        >
          {menuOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {/* Mobile menu: full-height panel with large tap targets */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-rule bg-paper md:hidden"
      >
        <ul className="px-5 pt-4">
          {NAV_SECTIONS.map((s) => (
            <li key={s.id} className="border-b border-rule">
              <a
                href={`#${s.id}`}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center justify-between py-5 font-wide text-2xl font-bold ${
                  activeSection === s.id ? "text-ink" : "text-graphite"
                }`}
              >
                {s.label}
                {activeSection === s.id && <span aria-hidden className="h-3 w-8 bg-hazard" />}
              </a>
            </li>
          ))}
        </ul>
        <div className="px-5 py-8">
          <a
            href="mailto:Adv.dinuka@gmail.com"
            className="flex h-14 w-full items-center justify-center rounded-sm bg-ink text-lg font-medium text-paper"
          >
            Email me
          </a>
        </div>
      </div>
    </header>
  );
}
