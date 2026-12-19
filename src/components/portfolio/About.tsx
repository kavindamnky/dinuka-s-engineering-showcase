import { Section } from "./Section";
import { Reveal } from "./Reveal";

const PHOTO_URL =
  "https://r2.fivemanage.com/sKmCaper4V0L7Y1FjfMDf/WhatsAppImage2026-05-28at12.00.58AM.jpeg";

const FACTS = [
  { label: "Studying", value: "BSc Eng (Hons) Mechanical, Mechatronics, SLIIT" },
  { label: "Based in", value: "Colombo, Sri Lanka" },
  { label: "Focus", value: "Autonomous robots, industrial automation, embedded systems" },
  { label: "Leadership", value: "Media Chairperson, IMechE and IESL student chapters" },
];

export function About() {
  return (
    <Section id="about" index="03" title="About me">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl panel-edge p-1.5">
            <img
              src={PHOTO_URL}
              alt="Dinuka Nirman"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-xl object-cover"
            />
            <div className="absolute inset-x-1.5 bottom-1.5 rounded-b-xl bg-gradient-to-t from-black/90 to-transparent p-5 pt-16">
              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-[14px]">
                {FACTS.slice(0, 2).map((f) => (
                  <div key={f.label}>
                    <dt className="text-text/60">{f.label}</dt>
                    <dd className="font-medium leading-snug text-text">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7">
          <p className="text-[clamp(1.5rem,2.8vw,2rem)] font-medium leading-snug text-text">
            I like the point where code meets hardware: where a control loop has to move a real
            motor, and a sensor reading has to survive a noisy factory floor.
          </p>
          <div className="mt-8 max-w-[38rem] space-y-5 text-lg leading-[1.7] text-dim">
            <p>
              I'm studying Mechanical Engineering, specialising in Mechatronics, at SLIIT. Most of
              my work joins intelligent control with solid mechanical design: autonomous navigation,
              industrial safety systems and automation on real equipment.
            </p>
            <p>
              I've built ROS 2 navigation stacks, programmed STM32 and ESP32 boards and designed my
              own PCBs. I model parts in SolidWorks and render them in Blender before they're
              printed or machined, so the prototype on the bench is close to the one on screen.
            </p>
            <p>
              Outside engineering I lead media for student chapters including IMechE and IESL, and
              served as a Non-Commissioned Officer in the National Cadet Corps.
            </p>
          </div>
          <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {FACTS.slice(2).map((f) => (
              <div key={f.label} className="bg-panel p-5">
                <dt className="text-[14px] text-dim">{f.label}</dt>
                <dd className="mt-1 font-medium leading-snug text-text">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
