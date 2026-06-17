import { useEffect, useState } from "react";

const ROLES = ["UG Mechatronic Engineer", "3D Artist", "Designer"];
const IMAGE_URL = "https://r2.fivemanage.com/sKmCaper4V0L7Y1FjfMDf/Unt2.png";

export function Hero() {
  const [text, setText] = useState("");
  const [roleIdx, setRoleIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(t);
  }, []);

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
    <section
      id="home"
      className="relative min-h-screen flex flex-col md:flex-row items-center overflow-hidden bg-black"
    >
      {/* ── DESKTOP: right-anchored background photo ── */}
      <div
        className="hidden md:block absolute inset-0 bg-no-repeat"
        style={{
          backgroundImage: `url('${IMAGE_URL}')`,
          backgroundSize: "contain",
          backgroundPosition: "right center",
        }}
      />

      {/* ── DESKTOP: gradient overlay ── */}
      <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/10" />
      <div className="hidden md:block absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />

      {/* ── MOBILE: stacked photo at top ── */}
      <div className="md:hidden w-full relative shrink-0">
        <img
          src={IMAGE_URL}
          alt="Dinuka Nirman"
          className="w-full max-h-[75vw] object-cover object-top"
        />
        {/* fade bottom edge into black */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black via-black/80 to-transparent" />
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-16 pt-6 pb-20 md:py-32">
        <div className="max-w-xl">
          {/* Eyebrow */}
          <p
            className={`text-emerald-400 text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-4 transition-all duration-700 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Welcome to my portfolio
          </p>

          {/* Name */}
          <h1
            className={`text-3xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight transition-all duration-700 delay-100 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            Hi, I'm <span className="text-emerald-400">Dinuka</span> Nirman
          </h1>

          {/* Typewriter role */}
          <p
            className={`mt-5 text-[17px] sm:text-xl md:text-2xl text-white font-normal min-h-8 transition-all duration-700 delay-200 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            I am a <span className="text-emerald-400 font-semibold">{text}</span>
            <span className="inline-block w-0.5 h-5 bg-emerald-400 ml-0.5 align-middle animate-pulse" />
          </p>

          {/* Bio */}
          <p
            className={`mt-5 text-sm sm:text-base text-white/60 max-w-md leading-relaxed transition-all duration-700 delay-300 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            I am a mechatronic engineer passionate about bringing autonomous systems and creative
            design to life.
          </p>

          {/* CTA */}
          <div
            className={`mt-8 md:mt-10 flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-[400ms] ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full sm:w-auto text-center inline-block bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold tracking-widest uppercase px-8 py-4 rounded transition-all duration-300 hover:shadow-[0_0_24px_rgba(52,211,153,0.4)] hover:-translate-y-0.5"
            >
              Connect with me
            </a>
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full sm:w-auto text-center inline-block border border-white/20 hover:border-emerald-400/60 text-white text-xs font-bold tracking-widest uppercase px-8 py-4 rounded transition-all duration-300 hover:bg-white/5 hover:-translate-y-0.5"
            >
              View projects
            </a>
          </div>
        </div>
      </div>

      {/* ── Scroll indicator (desktop only) ── */}
      <div
        className={`hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-1 transition-all duration-700 delay-[600ms] ${
          mounted ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="text-white/30 text-[10px] tracking-widest uppercase">Scroll</span>
        <span className="w-px h-10 bg-gradient-to-b from-white/30 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
