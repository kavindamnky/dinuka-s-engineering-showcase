import { Section } from "./Section";
import { GraduationCap, Users, Award, Shield } from "lucide-react";

const ACTIVITIES = [
  { icon: Users, role: "Vice President", org: "SLIIT Faculty of Engineering Media Club" },
  { icon: Award, role: "Media Chairperson", org: "IMechE Student Chapter — SLIIT" },
  { icon: Award, role: "Media Chairperson", org: "IESL Student Chapter — SLIIT" },
  { icon: Shield, role: "Non-Commissioned Officer", org: "National Cadet Corps Sri Lanka" },
];

const MEMBERSHIPS = ["IESL", "IMechE", "FEMC"];

export function Education() {
  return (
    <Section id="education" eyebrow="Background" title="Education & affiliations.">
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-border bg-card p-7 flex gap-5 items-start">
          <div className="size-14 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-display font-bold text-lg shrink-0">
            <GraduationCap className="size-6" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">SLIIT</p>
            <h3 className="font-display font-bold text-xl leading-tight">
              BSc Engineering (Hons) — Mechanical Engineering
            </h3>
            <p className="text-sm text-muted-foreground mt-1">Mechatronics Specialisation</p>
            <p className="text-sm text-muted-foreground mt-3">May 2023 — Present</p>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-7">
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

      <div className="mt-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
          Professional Memberships
        </p>
        <div className="flex flex-wrap gap-3">
          {MEMBERSHIPS.map((m) => (
            <span
              key={m}
              className="rounded-full border border-primary/30 bg-primary-soft text-primary px-5 py-2 font-display font-semibold text-sm hover:bg-primary hover:text-primary-foreground transition"
            >
              {m}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
