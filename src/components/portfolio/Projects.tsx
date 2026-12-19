import { Link } from "@tanstack/react-router";
import { PROJECTS } from "@/lib/projectData";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      intro="Robots, safety systems and machines I've designed and built, for industry clients and for university design courses. Open any project for the full specs, photos and video."
    >
      <ol className="divide-y divide-rule border-b border-rule">
        {PROJECTS.map((p, i) => (
          <li key={p.id} className="py-10 first:pt-0 md:py-14">
            <article className="grid gap-6 md:grid-cols-12 md:gap-10">
              <Link
                to="/projects/$projectId"
                params={{ projectId: p.id }}
                tabIndex={-1}
                aria-hidden
                className={`group block overflow-hidden border border-ink bg-paper-deep md:col-span-7 ${
                  i % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <img
                  src={p.images[0]}
                  alt=""
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </Link>

              <div className="flex flex-col md:col-span-5">
                <p className="font-narrow text-[14px] text-graphite">
                  Drawing {p.no} <span className="mx-1.5 text-rule">/</span> {p.domain}
                </p>
                <h3 className="mt-2 font-wide text-2xl font-extrabold leading-tight text-ink sm:text-[1.75rem]">
                  <Link
                    to="/projects/$projectId"
                    params={{ projectId: p.id }}
                    className="decoration-hazard decoration-[3px] underline-offset-[6px] hover:underline"
                  >
                    {p.title}
                  </Link>
                </h3>
                <p className="mt-3 text-[17px] leading-relaxed text-ink/80">{p.shortDesc}</p>

                <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-[15px]">
                  <div>
                    <dt className="font-narrow text-[13px] text-graphite">My role</dt>
                    <dd className="leading-snug text-ink">{p.role}</dd>
                  </div>
                  <div>
                    <dt className="font-narrow text-[13px] text-graphite">
                      {p.client ? "Client" : "When"}
                    </dt>
                    <dd className="leading-snug text-ink">{p.client ?? p.timeline}</dd>
                  </div>
                </dl>

                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Main tools">
                  {p.techStack.slice(0, 5).map((t) => (
                    <li
                      key={t}
                      className="rounded-sm border border-rule bg-card px-2 py-1 text-[13px] text-ink"
                    >
                      {t}
                    </li>
                  ))}
                  {p.techStack.length > 5 && (
                    <li className="px-1 py-1 text-[13px] text-graphite">
                      +{p.techStack.length - 5} more
                    </li>
                  )}
                </ul>

                <div className="mt-7">
                  <Link
                    to="/projects/$projectId"
                    params={{ projectId: p.id }}
                    className="inline-flex h-12 items-center rounded-sm border border-ink px-5 text-[15px] font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
                  >
                    Open project
                  </Link>
                </div>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}
