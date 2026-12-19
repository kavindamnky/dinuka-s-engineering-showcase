import { Section } from "./Section";
import { Reveal } from "./Reveal";

const ROLES = [
  { role: "Vice President", org: "SLIIT Faculty of Engineering Media Club" },
  { role: "Media Chairperson", org: "IMechE Student Chapter, SLIIT" },
  { role: "Media Chairperson", org: "IESL Student Chapter, SLIIT" },
  { role: "Non-Commissioned Officer", org: "National Cadet Corps, Sri Lanka" },
];

const MEMBERSHIPS = [
  {
    name: "IESL",
    full: "Institution of Engineers Sri Lanka",
    logo: "https://r2.fivemanage.com/sKmCaper4V0L7Y1FjfMDf/IESL_1747389764.png",
  },
  {
    name: "IMechE",
    full: "Institution of Mechanical Engineers",
    logo: "https://r2.fivemanage.com/sKmCaper4V0L7Y1FjfMDf/images.jpg",
  },
  {
    name: "FEMC",
    full: "Faculty of Engineering Media Club",
    logo: "https://r2.fivemanage.com/sKmCaper4V0L7Y1FjfMDf/FEMClogo(1)copy.png",
  },
];

export function Education() {
  return (
    <Section id="education" index="05" title="Education and leadership">
      <div className="grid gap-5 lg:grid-cols-12">
        <Reveal className="rounded-2xl panel-edge p-6 sm:p-8 lg:col-span-7">
          <div className="flex items-start gap-5">
            <div className="flex size-16 shrink-0 items-center justify-center rounded-xl bg-white p-2">
              <img
                src="https://r2.fivemanage.com/sKmCaper4V0L7Y1FjfMDf/images.png"
                alt="SLIIT"
                loading="lazy"
                className="size-full object-contain"
              />
            </div>
            <div>
              <p className="text-[14px] text-dim">May 2023 to present</p>
              <h3 className="mt-1 text-2xl font-semibold leading-tight text-text">
                BSc Engineering (Hons), Mechanical Engineering
              </h3>
              <p className="mt-1.5 text-[16px] text-dim">
                Mechatronics specialisation, Sri Lanka Institute of Information Technology
              </p>
            </div>
          </div>
          <div className="mt-8 border-t border-line pt-6">
            <h4 className="text-[14px] text-dim">Professional memberships</h4>
            <ul className="mt-4 flex flex-wrap gap-3">
              {MEMBERSHIPS.map((m) => (
                <li
                  key={m.name}
                  className="flex items-center gap-3 rounded-xl border border-line bg-void/60 py-2 pl-2 pr-4"
                >
                  <span className="flex size-10 items-center justify-center rounded-lg bg-white p-1">
                    <img src={m.logo} alt="" loading="lazy" className="size-full object-contain" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[15px] font-semibold text-text">{m.name}</span>
                    <span className="block text-[13px] text-dim">{m.full}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={100} className="rounded-2xl panel-edge p-6 sm:p-8 lg:col-span-5">
          <h3 className="text-xl font-semibold text-text">Leadership</h3>
          <ul className="mt-5 space-y-4">
            {ROLES.map((r) => (
              <li key={r.org} className="flex gap-3.5">
                <span aria-hidden className="mt-2 size-2 shrink-0 rounded-full bg-signal" />
                <span className="leading-snug">
                  <span className="block font-medium text-text">{r.role}</span>
                  <span className="block text-[15px] text-dim">{r.org}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
