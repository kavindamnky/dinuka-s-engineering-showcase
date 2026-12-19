import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useState, type CSSProperties } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Expand,
  FileText,
  Github,
  Globe,
  X,
} from "lucide-react";
import { PROJECTS, type Project } from "@/lib/projectData";
import { ProgressBar } from "@/components/portfolio/ProgressBar";
import { Reveal } from "@/components/portfolio/Reveal";

export const Route = createFileRoute("/projects/$projectId")({
  head: (ctx) => {
    const project = PROJECTS.find((p) => p.id === ctx.params.projectId);
    return {
      meta: [
        { title: project ? `${project.title}, by Dinuka Nirman` : "Project not found" },
        { name: "description", content: project ? project.shortDesc : "Project details" },
        ...(project
          ? [
              { property: "og:title", content: project.title },
              { property: "og:description", content: project.shortDesc },
              { property: "og:image", content: project.cover ?? project.images[0] },
            ]
          : []),
      ],
    };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { projectId } = Route.useParams();
  const index = PROJECTS.findIndex((p) => p.id === projectId);
  const project = PROJECTS[index];

  if (!project) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-void px-6 text-center">
        <h1 className="text-4xl font-semibold text-text">Project not found</h1>
        <p className="mt-3 max-w-md text-dim">
          This link doesn't match any project on the site. It may have been renamed.
        </p>
        <Link
          to="/"
          hash="projects"
          className="mt-8 inline-flex h-12 items-center rounded-xl bg-signal px-6 font-semibold text-[#14100a]"
        >
          See all projects
        </Link>
      </main>
    );
  }

  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const isFile = (url: string) => /\.(mp4|webm|mov)(\?|$)/i.test(url);

  return (
    <div className="min-h-screen bg-void text-text">
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
        <nav className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-2xl border border-line bg-panel/75 px-2 pr-4 backdrop-blur-xl">
          <Link
            to="/"
            hash="projects"
            className="inline-flex h-10 items-center gap-2 rounded-xl px-3 text-[15px] font-medium text-text hover:bg-white/[0.06]"
          >
            <ArrowLeft className="size-4" /> All projects
          </Link>
          <Link to="/" className="font-semibold tracking-tight text-text">
            Dinuka Nirman
          </Link>
        </nav>
      </header>

      <main>
        {/* Title */}
        <section className="relative overflow-hidden pb-10 pt-32 md:pt-40">
          <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[800px] -translate-x-1/2 rounded-full bg-signal/10 blur-[120px]"
          />
          <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[15px] text-dim">
              <span className="font-mono text-signal">{project.no}</span>
              <span>{project.domain}</span>
              <span aria-hidden className="text-line">
                /
              </span>
              <span>{project.context}</span>
              {project.progress && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-scan/30 bg-scan/10 px-2.5 py-0.5 text-[13px] text-scan">
                  <span className="pulse-dot relative size-1.5 rounded-full bg-scan" /> In progress
                </span>
              )}
            </p>
            <h1 className="mt-4 max-w-4xl text-[clamp(2.25rem,6vw,4.25rem)] font-semibold leading-[1.02]">
              {project.title}
            </h1>
            <p className="mt-5 max-w-[42rem] text-lg leading-relaxed text-dim sm:text-xl">
              {project.shortDesc}
            </p>
            <FactStrip project={project} />
          </div>
        </section>

        {/* Main media */}
        <section className="mx-auto max-w-6xl px-5 sm:px-8">
          {project.videoUrl ? (
            <div className="overflow-hidden rounded-2xl panel-edge p-1.5">
              {isFile(project.videoUrl) ? (
                <video
                  src={project.videoUrl}
                  poster={project.cover}
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-video w-full rounded-xl bg-black"
                />
              ) : (
                <iframe
                  src={project.videoUrl}
                  title={`${project.title} video`}
                  className="aspect-video w-full rounded-xl border-0"
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          ) : project.loopUrl ? (
            <div className="overflow-hidden rounded-2xl bg-black panel-edge p-1.5">
              <video
                src={project.loopUrl}
                autoPlay
                muted
                loop
                playsInline
                aria-label={project.videoCaption ?? `${project.title} simulation clip`}
                className="mx-auto max-h-[min(70vh,560px)] w-auto max-w-full rounded-xl bg-black"
              />
            </div>
          ) : null}
          {(project.videoUrl || project.loopUrl) && project.videoCaption && (
            <p className="mt-3 max-w-[52rem] text-[14px] leading-relaxed text-dim">
              {project.videoCaption}
            </p>
          )}
          {project.progress && <ProgressPanel project={project} />}
          <Gallery project={project} />
        </section>

        {/* Write-up and specs */}
        <section className="py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <Reveal>
                <h2 className="text-3xl font-semibold">Overview</h2>
                <p className="mt-5 max-w-[42rem] text-lg leading-[1.75] text-dim">
                  {project.longDesc}
                </p>
              </Reveal>

              <Reveal className="mt-16">
                <h2 className="text-3xl font-semibold">What I did</h2>
                <ul className="mt-6 space-y-3">
                  {project.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex gap-4 rounded-xl border border-line bg-panel/60 p-4 text-[16px] leading-relaxed text-text/85"
                    >
                      <span
                        aria-hidden
                        className="mt-2 size-2 shrink-0 rounded-full bg-signal shadow-[0_0_12px_rgba(255,178,36,0.8)]"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal className="mt-16">
                <h2 className="text-3xl font-semibold">Tools</h2>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {project.techStack.map((t) => (
                    <li
                      key={t}
                      className="rounded-lg border border-line bg-white/[0.03] px-3 py-1.5 text-[15px] text-text/90"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <aside className="lg:col-span-5">
              <div className="space-y-6 lg:sticky lg:top-28">
                {project.report && <ReportCard report={project.report} />}
                <div className="rounded-2xl panel-edge p-6">
                  <h2 className="text-xl font-semibold">Specifications</h2>
                  <dl className="mt-4 divide-y divide-line">
                    {Object.entries(project.specifications).map(([k, v]) => (
                      <div key={k} className="grid grid-cols-[minmax(7rem,38%)_1fr] gap-4 py-3">
                        <dt className="text-[14px] text-dim">{k}</dt>
                        <dd className="font-mono text-[13.5px] leading-relaxed text-text/90">
                          {v}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Next project */}
        <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
          <Link
            to="/projects/$projectId"
            params={{ projectId: next.id }}
            className="group grid overflow-hidden rounded-2xl panel-edge sm:grid-cols-[1fr_280px]"
          >
            <div className="flex items-center justify-between gap-6 p-6 sm:p-8">
              <div>
                <p className="text-[14px] text-dim">Next project</p>
                <p className="mt-1 text-2xl font-semibold leading-tight">{next.title}</p>
              </div>
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-signal text-[#14100a] transition-transform group-hover:rotate-45">
                <ArrowUpRight className="size-5" />
              </span>
            </div>
            <img
              src={next.cover ?? next.images[0]}
              alt=""
              loading="lazy"
              className="hidden h-full w-full object-cover opacity-80 transition group-hover:opacity-100 sm:block"
            />
          </Link>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="text-lg text-text/85">
            Want to talk about this project, or something like it?
          </p>
          <a
            href={`mailto:Adv.dinuka@gmail.com?subject=${encodeURIComponent(`About: ${project.title}`)}`}
            className="inline-flex h-12 items-center justify-center rounded-xl bg-signal px-6 font-semibold text-[#14100a] transition hover:brightness-110"
          >
            Email Dinuka
          </a>
        </div>
      </footer>
    </div>
  );
}

function FactStrip({ project }: { project: Project }) {
  const facts = [
    { label: "My role", value: project.role },
    { label: "When", value: project.timeline },
    ...(project.client ? [{ label: "Client", value: project.client }] : []),
  ];
  return (
    <div className="mt-10 flex flex-col gap-3 lg:flex-row lg:items-stretch">
      <dl
        style={{ "--n": facts.length } as CSSProperties}
        className="grid flex-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-[repeat(var(--n),minmax(0,1fr))]"
      >
        {facts.map((f) => (
          <div key={f.label} className="bg-panel/90 px-5 py-4">
            <dt className="text-[13px] text-dim">{f.label}</dt>
            <dd className="mt-1 font-medium leading-snug">{f.value}</dd>
          </div>
        ))}
      </dl>
      {(project.githubUrl || project.liveUrl || project.report) && (
        <div className="flex flex-wrap gap-2 lg:flex-col lg:justify-center">
          {project.report && (
            <a
              href="#report"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-signal px-4 text-[15px] font-semibold text-[#14100a]"
            >
              <FileText className="size-4" /> Read the report
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-line px-4 text-[15px] text-text hover:border-white/25"
            >
              <Github className="size-4" /> Source code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-line px-4 text-[15px] text-text hover:border-white/25"
            >
              <Globe className="size-4" /> Live demo
            </a>
          )}
        </div>
      )}
    </div>
  );
}

function ReportCard({ report }: { report: NonNullable<Project["report"]> }) {
  return (
    <div id="report" className="scroll-mt-28 overflow-hidden rounded-2xl panel-edge">
      <div className="flex gap-5 p-6">
        {report.cover && (
          <a
            href={report.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-24 shrink-0 overflow-hidden rounded-md bg-white shadow-[0_10px_30px_-8px_rgba(0,0,0,0.7)] ring-1 ring-white/10 transition hover:-rotate-2"
          >
            <img src={report.cover} alt="Report title page" className="w-full" />
          </a>
        )}
        <div className="min-w-0">
          <p className="text-[13px] text-signal">Project report</p>
          <h2 className="mt-1 text-lg font-semibold leading-snug">{report.title}</h2>
          <p className="mt-1 text-[14px] text-dim">
            PDF{report.pages ? `, ${report.pages} pages` : ""}
            {report.size ? `, ${report.size}` : ""}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 border-t border-line">
        <a
          href={report.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 items-center justify-center gap-2 border-r border-line text-[15px] font-medium text-text hover:bg-white/[0.04]"
        >
          <FileText className="size-4" /> Read
        </a>
        <a
          href={report.url}
          download
          className="inline-flex h-12 items-center justify-center gap-2 text-[15px] font-medium text-text hover:bg-white/[0.04]"
        >
          <Download className="size-4" /> Download
        </a>
      </div>
    </div>
  );
}

function Gallery({ project }: { project: Project }) {
  const [open, setOpen] = useState<number | null>(null);
  const images = project.images;
  const go = useCallback(
    (dir: 1 | -1) => setOpen((i) => (i === null ? i : (i + dir + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go]);

  if (images.length === 0) return null;

  return (
    <>
      <div className="mt-6 flex items-end justify-between">
        <h2 className="text-xl font-semibold">Photos and drawings</h2>
        <p className="text-[14px] text-dim">{images.length} images, tap to enlarge</p>
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {images.map((src, i) => (
          <li key={src} className={i === 0 && !project.videoUrl ? "col-span-2 row-span-2" : ""}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Enlarge image ${i + 1} of ${images.length}`}
              className="group relative block size-full overflow-hidden rounded-xl border border-line bg-panel"
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className={`aspect-square size-full transition-transform duration-500 group-hover:scale-105 ${
                  project.imageFit === "contain" ? "bg-white object-contain p-2" : "object-cover"
                }`}
              />
              <span className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-lg bg-black/60 opacity-0 backdrop-blur transition group-hover:opacity-100">
                <Expand className="size-4" />
              </span>
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title}, image ${open + 1} of ${images.length}`}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setOpen(null)}
        >
          <img
            key={images[open]}
            src={images[open]}
            alt={`${project.title}, image ${open + 1} of ${images.length}`}
            onClick={(e) => e.stopPropagation()}
            className={`max-h-[85vh] max-w-full rounded-lg object-contain animate-in zoom-in-95 duration-200 ${
              project.imageFit === "contain" ? "bg-white p-3" : ""
            }`}
          />
          <button
            type="button"
            onClick={() => setOpen(null)}
            aria-label="Close"
            className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20"
          >
            <X className="size-5" />
          </button>
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(-1);
                }}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20"
              >
                <ChevronLeft className="size-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(1);
                }}
                aria-label="Next image"
                className="absolute right-3 top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20"
              >
                <ChevronRight className="size-6" />
              </button>
              <p className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-3 py-1 text-[14px] text-white">
                {open + 1} of {images.length}
              </p>
            </>
          )}
        </div>
      )}
    </>
  );
}

function ProgressPanel({ project }: { project: Project }) {
  const progress = project.progress!;
  return (
    <section
      aria-labelledby="progress-heading"
      className="mt-10 overflow-hidden rounded-2xl panel-edge"
    >
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <p className="text-[13px] text-scan">Updated {progress.updated}</p>
          <h2 id="progress-heading" className="mt-1 text-2xl font-semibold">
            Where it stands
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed text-text/85">{progress.now}</p>
          <div className="mt-6">
            <ProgressBar milestones={progress.milestones} />
          </div>
        </div>
        <ol className="relative lg:col-span-8">
          {progress.milestones.map((m, i) => (
            <li key={m.label} className="relative flex gap-4 pb-5 last:pb-0">
              {i < progress.milestones.length - 1 && (
                <span
                  aria-hidden
                  className={`absolute left-[9px] top-6 h-[calc(100%-12px)] w-px ${
                    m.status === "done" ? "bg-signal/50" : "bg-line"
                  }`}
                />
              )}
              <span
                aria-hidden
                className={`relative mt-1 flex size-[19px] shrink-0 items-center justify-center rounded-full border-2 ${
                  m.status === "done"
                    ? "border-signal bg-signal"
                    : m.status === "active"
                      ? "border-scan bg-void"
                      : "border-line bg-void"
                }`}
              >
                {m.status === "done" && (
                  <svg viewBox="0 0 12 12" className="size-2.5 text-[#14100a]">
                    <path
                      d="M2.5 6.2 5 8.5l4.5-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                  </svg>
                )}
                {m.status === "active" && (
                  <span className="size-2 animate-pulse rounded-full bg-scan" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <p
                    className={`font-medium leading-snug ${
                      m.status === "next" ? "text-dim" : "text-text"
                    }`}
                  >
                    {m.label}
                    <span className="sr-only">
                      {m.status === "done"
                        ? " (done)"
                        : m.status === "active"
                          ? " (in progress)"
                          : " (planned)"}
                    </span>
                  </p>
                  {m.when && <p className="font-mono text-[12.5px] text-dim">{m.when}</p>}
                </div>
                {m.detail && <p className="mt-1 text-[14px] leading-snug text-dim">{m.detail}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
