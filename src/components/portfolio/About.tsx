import { Section } from "./Section";

const STATS = [
  { value: "04", label: "Featured Projects" },
  { value: "03", label: "Professional Memberships" },
  { value: "SLIIT", label: "2023 – Present" },
];

export function About() {
  return (
    <Section id="about" eyebrow="About" title="Engineering meets design.">
      <div className="grid md:grid-cols-5 gap-10 items-start">
        <div className="md:col-span-3 space-y-6 text-base md:text-lg leading-relaxed text-muted-foreground">
          <p>
            Results-driven Mechatronics Engineering Undergraduate at SLIIT with a comprehensive background in
            developing <span className="text-foreground font-medium">autonomous robotics</span> and{" "}
            <span className="text-foreground font-medium">industrial automation systems</span>. Specializing
            in intelligent control systems with robust mechanical design.
          </p>
          <p>
            I bridge the gap between engineering precision and creative expression — building hardware that
            thinks, and visuals that move.
          </p>
        </div>
        <div className="md:col-span-2 rounded-2xl border border-border bg-card p-2 shadow-sm">
          <div className="rounded-xl bg-primary-soft/50 p-6 space-y-5">
            {STATS.map((s) => (
              <div key={s.label} className="flex items-baseline justify-between border-b border-primary/15 pb-4 last:border-0 last:pb-0">
                <span className="font-display text-3xl md:text-4xl font-bold text-primary">{s.value}</span>
                <span className="text-sm text-muted-foreground text-right max-w-[60%]">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
