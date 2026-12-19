import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Section } from "./Section";
import { Reveal } from "./Reveal";

interface Role {
  role: string;
  org: string;
  when: string;
  where: string;
  current?: boolean;
  summary: string;
  tags: string[];
  projectId?: string;
}

// From Dinuka's LinkedIn experience, newest first.
const ROLES: Role[] = [
  {
    role: "Mechatronic Engineering Intern",
    org: "SAGT, South Asia Gateway Terminals",
    when: "Jun 2026 to Dec 2026",
    where: "Colombo, on-site",
    summary:
      "Engineering work on container-terminal equipment, using SolidWorks for mechanical design and Siemens PLCs for control.",
    tags: ["SolidWorks", "Siemens PLC", "Port equipment"],
  },
  {
    role: "Mechatronic Engineer, trainee",
    org: "Macktiles Lanka (Pvt) Ltd",
    when: "Jun 2025 to Sep 2025",
    where: "Bandaragama, on-site",
    summary:
      "Designed and installed a gas and smoke leak detection and alert system for the factory's LPG-fired tile kiln.",
    tags: ["ESP32", "PCB design", "Industrial safety"],
    projectId: "gas-smoke-detection",
  },
  {
    role: "Co-Founder",
    org: "Lumenworks lk",
    when: "May 2025 to present",
    where: "Malabe",
    current: true,
    // TODO(Dinuka): add one line on what Lumenworks does.
    summary: "Co-founder of Lumenworks lk, based in Malabe.",
    tags: [],
  },
  {
    role: "Motion Graphic Designer, freelance",
    org: "Fiverr",
    when: "Jul 2023 to present",
    where: "Remote",
    current: true,
    summary:
      "3D title sequences, animation and 3D modelling for clients, made in Unreal Engine, Blender, After Effects and SolidWorks.",
    tags: ["Unreal Engine", "Blender", "After Effects"],
  },
];

export function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      title="Experience"
      intro="Industry internships on factory and port equipment, alongside a studio I co-founded and three years of freelance 3D work."
    >
      <ol className="relative space-y-4 before:absolute before:bottom-6 before:left-[11px] before:top-6 before:w-px before:bg-line md:before:left-[calc(25%+11px)]">
        {ROLES.map((r, i) => (
          <Reveal
            as="li"
            key={r.org}
            delay={i * 70}
            className="relative md:grid md:grid-cols-4 md:gap-8"
          >
            <div className="hidden pt-6 text-right md:block">
              <p className="text-[15px] font-medium text-text">{r.when}</p>
              <p className="text-[14px] text-dim">{r.where}</p>
            </div>
            <span
              aria-hidden
              className={`absolute left-1.5 top-7 size-3 rounded-full ring-4 ring-void md:left-[calc(25%+6px)] ${
                r.current ? "bg-signal" : "bg-dim"
              }`}
            />
            <div className="ml-10 rounded-2xl panel-edge p-5 sm:p-6 md:col-span-3 md:ml-8">
              <p className="text-[14px] text-dim md:hidden">
                {r.when}, {r.where}
              </p>
              <h3 className="mt-1 text-xl font-semibold leading-snug text-text md:mt-0">
                {r.role}
              </h3>
              <p className="text-[16px] text-signal">{r.org}</p>
              <p className="mt-3 max-w-[40rem] text-[16px] leading-relaxed text-dim">{r.summary}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {r.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-line bg-white/[0.03] px-2 py-1 text-[13px] text-dim"
                  >
                    {t}
                  </span>
                ))}
                {r.projectId && (
                  <Link
                    to="/projects/$projectId"
                    params={{ projectId: r.projectId }}
                    className="ml-auto inline-flex items-center gap-1 text-[15px] font-medium text-text hover:text-signal"
                  >
                    See the project <ArrowUpRight className="size-4" />
                  </Link>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
