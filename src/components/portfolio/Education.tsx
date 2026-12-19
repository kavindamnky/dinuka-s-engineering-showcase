import { Section } from "./Section";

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
    <Section id="education" title="Education and leadership" className="bg-card">
      <div className="grid gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <div className="flex items-start gap-4">
            <div className="flex size-16 shrink-0 items-center justify-center border border-rule bg-white p-1.5">
              <img
                src="https://r2.fivemanage.com/sKmCaper4V0L7Y1FjfMDf/images.png"
                alt="SLIIT"
                loading="lazy"
                className="size-full object-contain"
              />
            </div>
            <div>
              <p className="font-narrow text-[14px] text-graphite">May 2023 to present</p>
              <h3 className="mt-1 font-wide text-xl font-bold leading-snug text-ink">
                BSc Engineering (Hons), Mechanical Engineering
              </h3>
              <p className="mt-1 text-[16px] text-ink/80">
                Mechatronics specialisation, Sri Lanka Institute of Information Technology
              </p>
            </div>
          </div>

          <h3 className="mt-12 font-narrow text-[15px] text-graphite">Professional memberships</h3>
          <ul className="mt-3 space-y-3">
            {MEMBERSHIPS.map((m) => (
              <li key={m.name} className="flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center border border-rule bg-white p-1">
                  <img src={m.logo} alt="" loading="lazy" className="size-full object-contain" />
                </span>
                <span className="text-[16px] leading-snug text-ink">
                  <span className="font-semibold">{m.name}</span>{" "}
                  <span className="text-graphite">{m.full}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-7">
          <h3 className="font-narrow text-[15px] text-graphite">Leadership roles</h3>
          <ul className="mt-3 divide-y divide-rule border-y border-ink">
            {ROLES.map((r) => (
              <li key={r.org} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <span className="font-semibold text-ink">{r.role}</span>
                <span className="text-ink/80">{r.org}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
