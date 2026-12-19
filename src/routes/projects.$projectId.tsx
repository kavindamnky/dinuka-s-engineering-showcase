import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, Github, Globe, Play } from "lucide-react";
import { PROJECTS, type Project } from "@/lib/projectData";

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
              { property: "og:image", content: project.images[0] },
            ]
          : []),
      ],
    };
  },
  component: ProjectPage,
});

type Media = { type: "video" | "image"; url: string };

function ProjectPage() {
  const { projectId } = Route.useParams();
  const index = PROJECTS.findIndex((p) => p.id === projectId);
  const project = PROJECTS[index];

  if (!project) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-paper px-6 text-center">
        <h1 className="font-wide text-4xl font-black text-ink">Project not found</h1>
        <p className="mt-3 max-w-md text-graphite">
          This project link doesn't match any project on the site. It may have been renamed.
        </p>
        <Link
          to="/"
          hash="projects"
          className="mt-8 inline-flex h-12 items-center rounded-sm bg-ink px-6 font-semibold text-paper"
        >
          See all projects
        </Link>
      </main>
    );
  }

  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            to="/"
            hash="projects"
            className="-ml-2 inline-flex h-11 items-center gap-2 px-2 text-[15px] font-medium text-ink hover:text-blueprint"
          >
            <ArrowLeft className="size-4" />
            All projects
          </Link>
          <Link to="/" className="font-wide text-[15px] font-extrabold text-ink">
            Dinuka Nirman
          </Link>
        </nav>
      </header>

      <main>
        <section className="drafting-grid pb-10 pt-12 md:pt-16">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <p className="font-narrow text-[15px] text-graphite">
              Drawing {project.no} <span className="mx-1.5 text-rule">/</span> {project.domain}
            </p>
            <h1 className="mt-3 max-w-4xl font-wide text-[clamp(2rem,6vw,3.75rem)] font-black leading-[1.02]">
              {project.title}
            </h1>
            <p className="mt-5 max-w-[40rem] text-lg leading-relaxed text-ink/80 sm:text-xl">
              {project.shortDesc}
            </p>
            <TitleBlock project={project} />
          </div>
        </section>

        <section className="">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <Gallery project={project} />
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="mx-auto grid max-w-6xl px-5 sm:px-8 gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="max-w-[40rem] lg:col-span-7">
              <h2 className="font-wide text-2xl font-extrabold">Overview</h2>
              <p className="mt-4 text-lg leading-[1.7] text-ink/85">{project.longDesc}</p>

              <h2 className="mt-14 font-wide text-2xl font-extrabold">What I did</h2>
              <ul className="mt-5 space-y-4">
                {project.points.map((pt) => (
                  <li key={pt} className="flex gap-4 text-[17px] leading-relaxed text-ink/85">
                    <span
                      aria-hidden
                      className="mt-[0.6em] size-2 shrink-0 bg-hazard ring-1 ring-ink"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-14 font-wide text-2xl font-extrabold">Tools</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.techStack.map((t) => (
                  <li
                    key={t}
                    className="rounded-sm border border-ink/70 bg-card px-3 py-1.5 text-[15px]"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:col-span-5">
              <div className="lg:sticky lg:top-24">
                <h2 className="font-wide text-2xl font-extrabold">Specifications</h2>
                <dl className="mt-5 border-t-2 border-ink">
                  {Object.entries(project.specifications).map(([k, v]) => (
                    <div
                      key={k}
                      className="grid grid-cols-[minmax(7rem,38%)_1fr] gap-4 border-b border-rule py-3 text-[15px]"
                    >
                      <dt className="font-narrow text-graphite">{k}</dt>
                      <dd className="leading-snug">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          </div>
        </section>

        {PROJECTS.length > 1 && (
          <section className="border-t border-rule ">
            <Link
              to="/projects/$projectId"
              params={{ projectId: next.id }}
              className="group mx-auto flex max-w-6xl px-5 sm:px-8 items-center justify-between gap-6 py-10"
            >
              <span>
                <span className="block font-narrow text-[15px] text-graphite">Next project</span>
                <span className="mt-1 block font-wide text-xl font-extrabold leading-tight decoration-hazard decoration-[3px] underline-offset-[6px] group-hover:underline sm:text-2xl">
                  {next.title}
                </span>
              </span>
              <ChevronRight className="size-7 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          </section>
        )}
      </main>

      <footer className="bg-ink py-12 text-paper ">
        <div className="mx-auto flex max-w-6xl px-5 sm:px-8 flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-lg text-paper/80">
            Want to talk about this project, or something like it?
          </p>
          <a
            href={`mailto:Adv.dinuka@gmail.com?subject=${encodeURIComponent(`About: ${project.title}`)}`}
            className="inline-flex h-14 items-center justify-center rounded-sm bg-hazard px-7 font-semibold text-ink hover:bg-[#ffcd2e]"
          >
            Email Dinuka
          </a>
        </div>
      </footer>
    </div>
  );
}

function TitleBlock({ project }: { project: Project }) {
  const cells: { label: string; value: ReactNode }[] = [
    { label: "My role", value: project.role },
    { label: "Timeline", value: project.timeline },
    ...(project.client ? [{ label: "Client", value: project.client }] : []),
  ];
  if (project.githubUrl || project.liveUrl) {
    cells.push({
      label: "Links",
      value: (
        <span className="flex flex-wrap gap-x-4">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-blueprint underline underline-offset-4"
            >
              <Github className="size-4" /> Source code
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-blueprint underline underline-offset-4"
            >
              <Globe className="size-4" /> Live demo
            </a>
          )}
        </span>
      ),
    });
  }

  return (
    <dl
      style={{ "--cols": cells.length } as CSSProperties}
      className="mt-10 grid grid-cols-1 border border-ink bg-paper sm:grid-cols-2 lg:grid-cols-[repeat(var(--cols),minmax(0,1fr))]"
    >
      {cells.map((c) => (
        <div
          key={c.label}
          className="border-b border-ink px-4 py-3 last:border-b-0 sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:border-b-0 lg:[&:nth-child(2n)]:border-r lg:last:border-r-0"
        >
          <dt className="font-narrow text-[13px] text-graphite">{c.label}</dt>
          <dd className="mt-0.5 font-medium leading-snug">{c.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Gallery({ project }: { project: Project }) {
  const media: Media[] = [
    ...(project.videoUrl ? [{ type: "video" as const, url: project.videoUrl }] : []),
    ...project.images.map((url) => ({ type: "image" as const, url })),
  ];
  const [active, setActive] = useState(0);

  useEffect(() => setActive(0), [project.id]);

  const go = (dir: 1 | -1) => setActive((i) => (i + dir + media.length) % media.length);
  const current = media[active];
  const isFile = (url: string) => /\.(mp4|webm|mov)(\?|$)/i.test(url);

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <div className="relative overflow-hidden border border-ink bg-ink">
        <div className="aspect-video w-full">
          {current.type === "video" ? (
            isFile(current.url) ? (
              <video
                key={current.url}
                src={current.url}
                controls
                playsInline
                preload="metadata"
                poster={project.images[0]}
                className="size-full object-contain"
              />
            ) : (
              <iframe
                key={current.url}
                src={current.url}
                title={`${project.title} video`}
                className="size-full border-0"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )
          ) : (
            <img
              key={current.url}
              src={current.url}
              alt={`${project.title}, photo ${active + 1} of ${media.length}`}
              className="size-full object-contain animate-in fade-in duration-300"
            />
          )}
        </div>

        {media.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-sm bg-paper/90 text-ink shadow hover:bg-paper"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-sm bg-paper/90 text-ink shadow hover:bg-paper"
            >
              <ChevronRight className="size-5" />
            </button>
            <p
              aria-live="polite"
              className="absolute bottom-3 right-3 rounded-sm bg-ink/80 px-2.5 py-1 text-[13px] text-paper"
            >
              {active + 1} of {media.length}
            </p>
          </>
        )}
      </div>

      {media.length > 1 && (
        <ul className="mt-3 flex snap-x gap-2 overflow-x-auto pb-2">
          {media.map((m, i) => (
            <li key={m.url + i} className="snap-start">
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={m.type === "video" ? "Show video" : `Show photo ${i + 1}`}
                aria-current={i === active ? "true" : undefined}
                className={`relative block h-16 w-24 overflow-hidden border-2 transition-colors sm:h-20 sm:w-28 ${
                  i === active ? "border-hazard" : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <img
                  src={m.type === "video" ? project.images[0] : m.url}
                  alt=""
                  loading="lazy"
                  className="size-full object-cover"
                />
                {m.type === "video" && (
                  <span className="absolute inset-0 flex items-center justify-center bg-ink/50">
                    <Play className="size-5 fill-paper text-paper" />
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
