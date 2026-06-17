import { Section } from "./Section";
import { Users, Award, Shield } from "lucide-react";

const ACTIVITIES = [
  { icon: Users, role: "Vice President", org: "SLIIT Faculty of Engineering Media Club" },
  { icon: Award, role: "Media Chairperson", org: "IMechE Student Chapter — SLIIT" },
  { icon: Award, role: "Media Chairperson", org: "IESL Student Chapter — SLIIT" },
  { icon: Shield, role: "Non-Commissioned Officer", org: "National Cadet Corps Sri Lanka" },
];

const MEMBERSHIPS = [
  { name: "IESL", logo: "https://r2.fivemanage.com/sKmCaper4V0L7Y1FjfMDf/IESL_1747389764.png" },
  { name: "IMechE", logo: "https://r2.fivemanage.com/sKmCaper4V0L7Y1FjfMDf/images.jpg" },
  { name: "FEMC", logo: "https://r2.fivemanage.com/sKmCaper4V0L7Y1FjfMDf/FEMClogo(1)copy.png" },
];

export function Education() {
  return (
    <Section id="education" eyebrow="Background" title="Education & affiliations.">
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-border bg-card p-7 flex gap-5 items-start reveal-item delay-100">
          <div className="size-16 rounded-xl bg-white flex items-center justify-center shrink-0 p-1.5 shadow-sm">
            <img
              src="https://r2.fivemanage.com/sKmCaper4V0L7Y1FjfMDf/images.png"
              alt="SLIIT logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
              SLIIT
            </p>
            <h3 className="font-display font-bold text-xl leading-tight">
              BSc Engineering (Hons) — Mechanical Engineering
            </h3>
            <p className="text-sm text-muted-foreground mt-1">Mechatronics Specialisation</p>
            <p className="text-sm text-muted-foreground mt-3">May 2023 — Present</p>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-7 reveal-item delay-200">
          <h3 className="font-display font-semibold text-lg mb-5">Extracurricular</h3>
          <ul className="space-y-4">
            {ACTIVITIES.map((a) => (
              <li key={a.org} className="flex items-start gap-3">
                <div className="size-8 rounded-md bg-primary-soft text-primary flex items-center justify-center shrink-0 mt-0.5">
                  <a.icon className="size-4" />
                </div>
                <div>
                  <p className="font-medium text-sm">{a.role}</p>
                  <p className="text-sm text-muted-foreground">{a.org}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 reveal-item delay-300">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
          Professional Memberships
        </p>
        <div className="flex flex-wrap gap-4">
          {MEMBERSHIPS.map((m, index) => (
            <div
              key={m.name}
              className="flex flex-col items-center gap-2.5 rounded-2xl border border-border bg-card p-4 w-28 hover:border-primary/40 transition reveal-item"
              style={{ transitionDelay: `${(index + 3) * 100}ms` }}
            >
              <div className="size-14 rounded-xl bg-white flex items-center justify-center p-1.5 shadow-sm">
                <img src={m.logo} alt={`${m.name} logo`} className="w-full h-full object-contain" />
              </div>
              <span className="text-xs font-semibold text-foreground tracking-wide">{m.name}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
