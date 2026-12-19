import { Link } from "@tanstack/react-router";
import { PROJECTS } from "@/lib/projectData";
import { SKILL_GROUPS, type Skill } from "@/lib/skills";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { SkillLogo } from "./SkillLogo";

function projectsUsing(skill: Skill) {
  if (!skill.match) return [];
  return PROJECTS.filter((p) =>
    p.techStack.some((t) => skill.match!.some((m) => t.toLowerCase().includes(m))),
  );
}

export function Skills() {
  return (
    <Section
      id="skills"
      index="04"
      title="Skills and tools"
      intro="Grouped by the job they do. Hover or tap a tool to see which projects it was used in."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {SKILL_GROUPS.map((g, gi) => (
          <Reveal key={g.name} delay={gi * 80} className="rounded-2xl panel-edge p-6 sm:p-7">
            <h3 className="text-xl font-semibold text-text">{g.name}</h3>
            <p className="mt-1.5 text-[15px] text-dim">{g.blurb}</p>
            <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {g.skills.map((s) => {
                const used = projectsUsing(s);
                return (
                  <li key={s.name} className="group/skill relative">
                    <div
                      tabIndex={used.length ? 0 : undefined}
                      className="flex h-full items-center gap-3 rounded-xl border border-line bg-void/60 px-3 py-3 transition-colors hover:border-white/20 focus:border-signal/60 focus:outline-none"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.05]">
                        <SkillLogo skill={s} size={22} />
                      </span>
                      <span className="min-w-0 text-[14px] font-medium leading-tight text-text">
                        {s.name}
                        {used.length > 0 && (
                          <span className="mt-0.5 block text-[12px] font-normal text-dim">
                            {used.length} {used.length === 1 ? "project" : "projects"}
                          </span>
                        )}
                      </span>
                    </div>
                    {used.length > 0 && (
                      <div className="invisible absolute inset-x-0 top-full z-20 mt-2 min-w-full rounded-xl border border-line bg-panel-2 p-3 opacity-0 shadow-2xl transition group-focus-within/skill:visible group-focus-within/skill:opacity-100 group-hover/skill:visible group-hover/skill:opacity-100">
                        <p className="text-[12px] text-dim">Used in</p>
                        <ul className="mt-1.5 space-y-1">
                          {used.map((p) => (
                            <li key={p.id}>
                              <Link
                                to="/projects/$projectId"
                                params={{ projectId: p.id }}
                                className="block text-[14px] leading-snug text-text hover:text-signal"
                              >
                                {p.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
