import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, FileText, Images, Play } from "lucide-react";
import { PROJECTS, type Project } from "@/lib/projectData";
import { ProgressBar } from "./ProgressBar";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

export function Projects() {
  const done = PROJECTS.filter((p) => !p.progress);
  const ongoing = PROJECTS.filter((p) => p.progress);
  const [featured, ...rest] = done;

  return (
    <Section
      id="projects"
      index="01"
      title="Projects"
      intro="Robots, safety systems and machines I've designed and built, for an industry client and for university design courses. Open any project for photos, video, specs and reports."
    >
      <Reveal>
        <FeaturedCard project={featured} />
      </Reveal>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {rest.map((p, i) => (
          <Reveal key={p.id} delay={i * 90}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>

      {ongoing.length > 0 && (
        <div className="mt-20">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-2 text-[14px] text-scan">
                <span className="pulse-dot relative size-2 rounded-full bg-scan" />
                In progress
              </p>
              <h3 className="mt-2 text-[clamp(1.75rem,3.5vw,2.5rem)] font-semibold leading-tight text-text">
                What I'm building now
              </h3>
            </div>
            <p className="max-w-md text-[16px] text-dim">
              Live projects, with what's done, what I'm on and what comes next.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {ongoing.map((p, i) => (
              <Reveal key={p.id} delay={i * 90}>
                <OngoingCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </Section>
  );
}

function MediaBadges({ project }: { project: Project }) {
  const photos = project.images.length;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Included on the project page">
      {project.videoUrl && (
        <li className="inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[12px] text-text backdrop-blur">
          <Play className="size-3" /> Video
        </li>
      )}
      {project.report && (
        <li className="inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[12px] text-text backdrop-blur">
          <FileText className="size-3" /> Report
        </li>
      )}
      <li className="inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[12px] text-text backdrop-blur">
        <Images className="size-3" /> {photos} photos
      </li>
    </ul>
  );
}

/** Plays the card's clip only while it's on screen, to save battery and data. */
function useInViewPlayback<T extends HTMLVideoElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return ref;
}

function FeaturedCard({ project: p }: { project: Project }) {
  const videoRef = useInViewPlayback();

  return (
    <Link
      to="/projects/$projectId"
      params={{ projectId: p.id }}
      className="group grid overflow-hidden rounded-2xl panel-edge lg:grid-cols-12"
    >
      <div className="relative overflow-hidden lg:col-span-7">
        {p.loopUrl ? (
          <video
            ref={videoRef}
            src={p.loopUrl}
            poster={p.cover}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
            className="aspect-video size-full object-cover transition-transform duration-700 group-hover:scale-[1.03] lg:aspect-auto"
          />
        ) : (
          <img
            src={p.cover ?? p.images[0]}
            alt=""
            loading="lazy"
            className="aspect-video size-full object-cover transition-transform duration-700 group-hover:scale-[1.03] lg:aspect-auto"
          />
        )}
        <div className="absolute left-4 top-4">
          <MediaBadges project={p} />
        </div>
      </div>

      <div className="flex flex-col p-6 sm:p-8 lg:col-span-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[13px] text-signal">{p.no}</span>
          <span className="text-[14px] text-dim">{p.context}</span>
        </div>
        <h3 className="mt-4 text-[clamp(1.6rem,3vw,2.25rem)] font-semibold leading-[1.08] text-text">
          {p.title}
        </h3>
        <p className="mt-4 text-[17px] leading-relaxed text-dim">{p.shortDesc}</p>
        <ul className="mt-6 space-y-2.5">
          {p.points.slice(0, 3).map((pt) => (
            <li key={pt} className="flex gap-3 text-[15px] leading-snug text-text/85">
              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-signal" />
              <span>{pt.split(/[.;:]/)[0]}</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto flex items-center justify-between pt-8">
          <ul className="flex flex-wrap gap-1.5">
            {p.techStack.slice(0, 4).map((t) => (
              <li
                key={t}
                className="rounded-md border border-line bg-white/[0.03] px-2 py-1 text-[13px] text-dim"
              >
                {t}
              </li>
            ))}
          </ul>
          <span className="ml-4 flex size-11 shrink-0 items-center justify-center rounded-full bg-signal text-[#14100a] transition-transform group-hover:rotate-45">
            <ArrowUpRight className="size-5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

function ProjectCard({ project: p }: { project: Project }) {
  return (
    <Link
      to="/projects/$projectId"
      params={{ projectId: p.id }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl panel-edge transition-transform duration-300 hover:-translate-y-1"
    >
      <div className="relative overflow-hidden">
        <img
          src={p.cover ?? p.images[0]}
          alt=""
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent" />
        <div className="absolute left-3 top-3">
          <MediaBadges project={p} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[13px] text-signal">{p.no}</span>
          <span className="truncate text-[13px] text-dim">{p.domain}</span>
        </div>
        <h3 className="mt-3 text-xl font-semibold leading-tight text-text">{p.title}</h3>
        <p className="mt-2.5 text-[15px] leading-relaxed text-dim">{p.shortDesc}</p>
        <div className="mt-auto flex items-center justify-between pt-6 text-[15px] font-medium text-text">
          <span className="text-dim transition-colors group-hover:text-text">
            {p.client ? `For ${p.client.replace(/ \(Pvt\) Ltd/, "")}` : p.timeline}
          </span>
          <ArrowUpRight className="size-5 text-signal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}

function OngoingCard({ project: p }: { project: Project }) {
  const progress = p.progress!;
  const active = progress.milestones.find((m) => m.status === "active");
  return (
    <Link
      to="/projects/$projectId"
      params={{ projectId: p.id }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl panel-edge"
    >
      <div className="relative overflow-hidden bg-white">
        <img
          src={p.cover ?? p.images[0]}
          alt=""
          loading="lazy"
          className="aspect-[16/9] w-full object-contain p-3 transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-void/85 px-2.5 py-1 text-[12px] text-scan backdrop-blur">
          <span className="size-1.5 rounded-full bg-scan" /> In progress
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-void/85 px-2.5 py-1 text-[12px] text-text/80 backdrop-blur">
          Updated {progress.updated}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[13px] text-signal">{p.no}</span>
          <span className="truncate text-[13px] text-dim">{p.context}</span>
        </div>
        <h4 className="mt-3 text-xl font-semibold leading-tight text-text sm:text-2xl">
          {p.title}
        </h4>
        <p className="mt-2.5 text-[15px] leading-relaxed text-dim">{p.shortDesc}</p>
        <div className="mt-6">
          <ProgressBar milestones={progress.milestones} />
        </div>
        {active && (
          <p className="mt-4 rounded-xl border border-scan/25 bg-scan/[0.06] px-4 py-3 text-[14px] leading-snug text-text/90">
            <span className="text-scan">Now: </span>
            {active.label}
          </p>
        )}
        <div className="mt-auto flex items-center justify-between pt-6 text-[15px] font-medium">
          <span className="text-dim transition-colors group-hover:text-text">See progress</span>
          <ArrowUpRight className="size-5 text-signal transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}
