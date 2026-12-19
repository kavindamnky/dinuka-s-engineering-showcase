import { Section } from "./Section";

const PHOTO_URL =
  "https://r2.fivemanage.com/sKmCaper4V0L7Y1FjfMDf/WhatsAppImage2026-05-28at12.00.58AM.jpeg";

const FACTS = [
  { label: "Degree", value: "BSc Eng (Hons) Mechanical, Mechatronics specialisation, SLIIT" },
  { label: "Hands-on with", value: "ROS navigation, STM32 and ESP32, custom PCBs" },
  { label: "Design tools", value: "SolidWorks for parts, Blender for visualisation" },
  { label: "Leadership", value: "Media Chairperson, IMechE and IESL student chapters" },
];

export function About() {
  return (
    <Section id="about" title="About me" className="bg-card">
      <div className="grid gap-12 md:grid-cols-12 md:gap-10">
        <aside className="md:col-span-5">
          <div className="max-w-xs border border-ink bg-paper-deep p-2">
            <img
              src={PHOTO_URL}
              alt="Dinuka Nirman"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <dl className="mt-8 divide-y divide-rule border-y border-rule">
            {FACTS.map((f) => (
              <div key={f.label} className="grid grid-cols-[8.5rem_1fr] gap-4 py-3 text-[15px]">
                <dt className="font-narrow text-graphite">{f.label}</dt>
                <dd className="text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </aside>

        <div className="max-w-[38rem] space-y-6 text-lg leading-[1.7] text-ink/85 md:col-span-7">
          <p className="font-wide text-2xl font-bold leading-snug text-ink">
            I like the point where code meets hardware: where a control loop has to move a real
            motor, and a sensor reading has to survive a noisy factory floor.
          </p>
          <p>
            I'm completing my BSc in Mechanical Engineering, specialising in Mechatronics, at SLIIT.
            Most of my work joins intelligent control with solid mechanical design, especially
            autonomous navigation and industrial safety systems.
          </p>
          <p>
            Outside class I've built ROS-based navigation stacks, programmed STM32 and ESP32 boards
            and designed my own PCBs. I model parts in SolidWorks and Blender before they're printed
            or machined, so the prototype that arrives on the bench is close to the one on screen.
          </p>
          <p>
            I also lead media for several professional student chapters, including IMechE and IESL,
            and served as a Non-Commissioned Officer in the National Cadet Corps. I'm looking for
            opportunities in automation and robotics where I can keep building real machines.
          </p>
        </div>
      </div>
    </Section>
  );
}
