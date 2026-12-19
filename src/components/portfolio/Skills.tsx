import { Link } from "@tanstack/react-router";
import { PROJECTS } from "@/lib/projectData";
import { Section } from "./Section";

/**
 * Skills grouped by what they're used for. `match` lists words to look for in
 * each project's tech stack, so every group can link to the projects that use it.
 */
const GROUPS = [
  {
    name: "Robotics and embedded",
    skills: ["ROS 2", "STM32", "ESP32", "Arduino", "Raspberry Pi", "PCB design (Altium)"],
    match: ["ros", "stm32", "esp32", "arduino", "raspberry", "altium", "pcb"],
  },
  {
    name: "Programming",
    skills: ["C and C++", "Python", "MATLAB", "Linux", "Git (GitHub, GitLab)"],
    match: ["c++", "python", "matlab"],
  },
  {
    name: "CAD and simulation",
    skills: ["SolidWorks", "Fusion 360", "AutoCAD", "Simulink", "Gazebo and RViz2"],
    match: ["solidworks", "simulink", "gazebo", "rviz"],
  },
  {
    name: "Visualisation and media",
    skills: [
      "Blender",
      "Unreal Engine",
      "Photoshop",
      "Illustrator",
      "Premiere Pro",
      "After Effects",
    ],
    match: [] as string[],
  },
];

function projectsUsing(match: string[]) {
  if (match.length === 0) return [];
  return PROJECTS.filter((p) =>
    p.techStack.some((t) => match.some((m) => t.toLowerCase().includes(m))),
  );
}

export function Skills() {
  return (
    <Section
      id="skills"
      title="Skills"
      intro="The tools I reach for, grouped by the job they do. Where a skill shows up in a project, you can jump straight to it."
    >
      <div className="divide-y divide-rule border-y border-ink">
        {GROUPS.map((g) => {
          const used = projectsUsing(g.match);
          return (
            <div key={g.name} className="grid gap-4 py-7 md:grid-cols-12 md:gap-10">
              <h3 className="font-wide text-lg font-bold leading-snug text-ink md:col-span-4">
                {g.name}
              </h3>
              <div className="md:col-span-8">
                <ul className="flex flex-wrap gap-2">
                  {g.skills.map((s) => (
                    <li
                      key={s}
                      className="rounded-sm border border-ink/70 bg-card px-3 py-1.5 text-[15px] text-ink"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
                {used.length === PROJECTS.length ? (
                  <p className="mt-4 text-[15px] text-graphite">Used in every project above.</p>
                ) : (
                  used.length > 0 && (
                    <p className="mt-4 text-[15px] text-graphite">
                      Used in{" "}
                      {used.map((p, i) => (
                        <span key={p.id}>
                          <Link
                            to="/projects/$projectId"
                            params={{ projectId: p.id }}
                            className="text-blueprint underline decoration-blueprint/40 underline-offset-4 hover:decoration-blueprint"
                          >
                            {p.title}
                          </Link>
                          {i < used.length - 2 ? ", " : i === used.length - 2 ? " and " : ""}
                        </span>
                      ))}
                    </p>
                  )
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
