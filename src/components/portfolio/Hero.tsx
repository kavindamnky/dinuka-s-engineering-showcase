import { Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, FileText, Play } from "lucide-react";
import { PROJECTS } from "@/lib/projectData";
import { ALL_SKILLS } from "@/lib/skills";
import { SkillLogo } from "./SkillLogo";

const STATS = [
  { value: "5", label: "projects, 2 of them in progress" },
  { value: "2", label: "engineering internships" },
  { value: "1", label: "system running in a factory" },
  { value: "3+", label: "years of freelance 3D work" },
];

export function Hero() {
  const featured = PROJECTS[0];

  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* Background: grid, LiDAR sweep and a warm glow */}
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="lidar-sweep pointer-events-none absolute left-1/2 top-[38%] size-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:left-[70%]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-signal/10 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-panel/70 py-1.5 pl-3 pr-4 text-[14px] text-dim backdrop-blur">
            <span className="pulse-dot relative size-2 rounded-full bg-emerald-400" />
            Open to internships and engineering roles
          </p>

          <h1 className="mt-6 text-[clamp(3rem,8.5vw,5.75rem)] font-semibold leading-[0.95] text-text">
            Dinuka Nirman
          </h1>
          <p className="mt-4 text-[clamp(1.25rem,2.6vw,1.75rem)] font-medium leading-snug text-text/90">
            Mechatronics engineer building robots that work outside the lab.
          </p>
          <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-dim">
            I'm a mechatronics undergraduate at SLIIT. I design autonomous robots, industrial safety
            systems and port-equipment automation, from the SolidWorks model to the ROS 2 stack and
            the soldered board.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-signal px-6 text-base font-semibold text-[#14100a] shadow-[0_8px_30px_-6px_rgba(255,178,36,0.55)] transition hover:brightness-110"
            >
              See my projects <ArrowDown className="size-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex h-13 items-center justify-center rounded-xl border border-line bg-white/[0.03] px-6 text-base font-semibold text-text transition hover:border-white/25 hover:bg-white/[0.06]"
            >
              Get in touch
            </a>
          </div>
        </div>

        {/* Featured project: the campus robot, playing */}
        <div className="lg:col-span-6">
          <Link
            to="/projects/$projectId"
            params={{ projectId: featured.id }}
            className="group relative block overflow-hidden rounded-2xl panel-edge p-1.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]"
          >
            <div className="relative overflow-hidden rounded-xl">
              {featured.loopUrl ? (
                <video
                  src={featured.loopUrl}
                  poster={featured.cover}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={`${featured.title}, demo clip`}
                  className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              ) : (
                <img
                  src={featured.cover ?? featured.images[0]}
                  alt=""
                  className="aspect-video w-full object-cover"
                />
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[12px] text-text backdrop-blur">
                <span className="size-1.5 rounded-full bg-red-500" /> Demo
              </span>
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-5">
                <div>
                  <p className="text-[13px] text-text/70">Featured project</p>
                  <p className="mt-0.5 text-lg font-semibold leading-tight text-text sm:text-xl">
                    {featured.title}
                  </p>
                </div>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-signal text-[#14100a] transition-transform group-hover:rotate-45">
                  <ArrowUpRight className="size-5" />
                </span>
              </div>
            </div>
          </Link>
          <div className="mt-3 flex flex-wrap gap-2 text-[14px] text-dim">
            {featured.videoUrl && (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1">
                <Play className="size-3.5" /> Full video
              </span>
            )}
            {featured.report && (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1">
                <FileText className="size-3.5" /> {featured.report.pages}-page report
              </span>
            )}
            {featured.techStack.slice(0, 3).map((t) => (
              <span key={t} className="rounded-lg border border-line px-2.5 py-1">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="relative mx-auto mt-16 max-w-6xl px-5 sm:px-8">
        <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-panel/60 backdrop-blur md:grid-cols-4">
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`p-5 sm:p-6 ${i % 2 === 0 ? "border-r border-line" : ""} ${
                i < 2 ? "border-b border-line md:border-b-0" : ""
              } ${i === 1 ? "md:border-r" : ""}`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block text-3xl font-semibold tracking-tight text-text sm:text-4xl">
                  {s.value}
                </span>
                <span className="mt-1 block text-[15px] leading-snug text-dim">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Tool logos, scrolling */}
      <div className="marquee-wrap relative mt-14 overflow-hidden border-y border-line bg-panel/40 py-5 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <ul className="marquee flex w-max items-center gap-10" aria-label="Tools I use">
          {[...ALL_SKILLS, ...ALL_SKILLS].map((s, i) => (
            <li
              key={`${s.name}-${i}`}
              aria-hidden={i >= ALL_SKILLS.length}
              className="flex items-center gap-2.5 whitespace-nowrap text-[15px] text-dim"
            >
              <SkillLogo skill={s} size={24} />
              {s.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
