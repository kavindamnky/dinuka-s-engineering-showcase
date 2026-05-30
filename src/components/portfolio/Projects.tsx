import { useState } from "react";
import { Section } from "./Section";
import { ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    no: "01",
    title: "Industrial Gas & Smoke Detection System",
    client: "Macktiles Lanka",
    domain: "Industrial Safety & IoT",
    points: [
      "ESP32 paired with MQ-6 / MQ-2 sensors on a custom-designed PCB",
      "Dual alarm system: 120dB siren + SMS notifications via SIM800L",
      "OLED display interface for live status & threshold tuning",
    ],
  },
  {
    no: "02",
    title: "Autonomous Micromouse Robot",
    domain: "Robotics & Navigation",
    points: [
      "Flood Fill algorithm for shortest-path maze solving",
      "Sensor fusion of IR sensors, encoders, and gyroscope",
      "DC motor drive with closed-loop control",
    ],
  },
  {
    no: "03",
    title: "Autonomous Campus Navigation Robot",
    domain: "Autonomous Systems & Robotics",
    points: [
      "Two-layer ROS2 architecture on Raspberry Pi 4 + ESP32",
      "LD06 LiDAR + 5× ultrasonic sensors for 360° mapping & SLAM",
      "Differential drive built around repurposed wiper motors",
    ],
  },
  {
    no: "04",
    title: "Wall-Following Robot with Ball Dispenser",
    domain: "Mechatronic System Design",
    points: [
      "IR-based wall-following navigation through a maze",
      "Custom 3D-printed ball dispenser driven by NEMA17 steppers",
      "Arduino Mega controller with LCD status display",
    ],
  },
];

export function Projects() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="projects" eyebrow="Selected Work" title="Projects.">
      <div className="grid md:grid-cols-2 gap-6">
        {PROJECTS.map((p, i) => {
          const isOpen = open === i;
          return (
            <article
              key={p.no}
              onClick={() => setOpen(isOpen ? null : i)}
              className={`group cursor-pointer rounded-2xl border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 ${
                isOpen ? "border-primary/50 shadow-lg shadow-primary/10" : "border-border hover:border-primary/30"
              }`}
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <span className="font-display text-sm font-semibold text-primary">PROJECT {p.no}</span>
                <ArrowUpRight className="size-5 text-muted-foreground group-hover:text-primary group-hover:rotate-12 transition" />
              </div>
              <h3 className="font-display font-bold text-2xl mb-2 leading-tight">{p.title}</h3>
              {p.client && <p className="text-sm text-muted-foreground mb-3">— {p.client}</p>}
              <div className="inline-flex items-center rounded-full bg-primary-soft/70 text-primary text-xs font-medium px-3 py-1 mb-4">
                {p.domain}
              </div>
              <div
                className={`grid transition-all duration-500 ease-out ${
                  isOpen ? "grid-rows-[1fr] opacity-100 mt-2" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <ul className="overflow-hidden space-y-2 text-sm text-muted-foreground">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
