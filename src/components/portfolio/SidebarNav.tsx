import { useScrollSection } from "./ScrollContext";

const SECTIONS = ["home", "about", "projects", "education", "skills", "contact"];
const SECTION_LABELS: Record<string, string> = {
  home: "Home",
  about: "About",
  projects: "Projects",
  education: "Education",
  skills: "Skills",
  contact: "Contact",
};

export function SidebarNav() {
  const { activeSection } = useScrollSection();

  const handleDotClick = (id: string) => {
    const el = id === "home" ? document.body : document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="hidden lg:flex fixed right-8 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-4 select-none">
      {SECTIONS.map((id) => {
        const isActive = activeSection === id;
        return (
          <button
            key={id}
            onClick={() => handleDotClick(id)}
            className="group relative flex items-center justify-end p-2 transition-all duration-300 cursor-pointer"
            aria-label={`Scroll to ${SECTION_LABELS[id]}`}
          >
            {/* Tooltip Label */}
            <span className="absolute right-8 px-2..5 py-1.5 rounded bg-black/80 border border-emerald-500/20 text-emerald-400 font-mono text-[9px] tracking-widest uppercase opacity-0 translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 pointer-events-none whitespace-nowrap shadow-xl">
              {SECTION_LABELS[id]}
            </span>

            {/* Dot boundary ring */}
            <span
              className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all duration-300 ${
                isActive
                  ? "border-emerald-400 scale-110 shadow-[0_0_8px_rgba(52,211,153,0.5)]"
                  : "border-white/20 group-hover:border-emerald-400/50"
              }`}
            >
              {/* Central Dot */}
              <span
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-emerald-400 scale-100"
                    : "bg-transparent scale-0 group-hover:bg-white/45 group-hover:scale-100"
                }`}
              />
            </span>
          </button>
        );
      })}
    </div>
  );
}
