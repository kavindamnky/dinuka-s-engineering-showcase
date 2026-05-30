import { Section } from "./Section";
import { Cpu, Wrench, Palette } from "lucide-react";

const GROUPS = [
  {
    icon: Cpu,
    title: "Embedded Systems",
    skills: ["STM32", "ESP32", "Arduino", "Raspberry Pi", "Sensors", "Actuators", "PCB Design"],
  },
  {
    icon: Wrench,
    title: "Software & CAD",
    skills: ["SolidWorks", "Fusion 360", "AutoCAD", "MATLAB", "C/C++", "Python", "ROS"],
  },
  {
    icon: Palette,
    title: "Creative Tools",
    skills: ["Blender", "Unreal Engine 5", "Photoshop", "Premiere Pro", "After Effects", "Illustrator"],
  },
];

export function Skills() {
  return (
    <Section id="skills" eyebrow="Toolkit" title="Technical skills.">
      <div className="grid md:grid-cols-3 gap-6">
        {GROUPS.map((g) => (
          <div
            key={g.title}
            className="rounded-2xl border border-border bg-card p-6 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300"
          >
            <div className="size-10 rounded-lg bg-primary-soft text-primary flex items-center justify-center mb-4">
              <g.icon className="size-5" />
            </div>
            <h3 className="font-display font-semibold text-lg mb-4">{g.title}</h3>
            <div className="flex flex-wrap gap-2">
              {g.skills.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-primary-soft/60 text-primary text-xs font-medium px-3 py-1.5 border border-primary/10"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
