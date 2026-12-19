const PORTRAIT_URL = "https://r2.fivemanage.com/sKmCaper4V0L7Y1FjfMDf/Unt2.png";

const TITLE_BLOCK = [
  { label: "Discipline", value: "Mechatronics engineering" },
  { label: "Studying at", value: "SLIIT, Sri Lanka" },
  { label: "Works with", value: "ROS 2, embedded C++, SolidWorks" },
  { label: "Status", value: "Open to new opportunities" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden drafting-grid">
      {/* Fade the grid out towards the bottom so the next section starts clean */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-paper"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-8 pt-28 sm:px-8 md:pt-36 lg:grid-cols-12 lg:gap-10 lg:pb-12">
        <div className="lg:col-span-7 lg:pt-6">
          <p className="text-[15px] text-graphite sm:text-base">
            Mechatronics engineer and 3D artist
          </p>

          <h1 className="mt-4 font-wide text-[clamp(3rem,11vw,6.25rem)] font-black leading-[0.9] text-ink">
            <span className="inline-block">
              Dinuka
              <br />
              Nirman
              {/* Dimension line measuring the name, drawn in once on load */}
              <span aria-hidden className="mt-5 flex items-center gap-0 text-ink">
                <span className="h-4 w-px bg-ink" />
                <span className="dim-line relative h-px flex-1 bg-ink">
                  <span className="absolute -left-px -top-[3px] border-y-[3.5px] border-r-[8px] border-y-transparent border-r-ink" />
                  <span className="absolute -right-px -top-[3px] border-y-[3.5px] border-l-[8px] border-y-transparent border-l-ink" />
                </span>
                <span className="h-4 w-px bg-ink" />
              </span>
            </span>
          </h1>
          <p
            aria-hidden
            className="dim-label -mt-1 font-narrow text-[13px] font-medium text-graphite"
          >
            Robotics, embedded systems and machine design
          </p>

          <p className="mt-8 max-w-[34rem] text-lg leading-relaxed text-ink/85 sm:text-xl">
            I design and build autonomous robots, industrial sensor systems and the mechanical parts
            that hold them together, from the first CAD sketch to the soldered board.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#projects"
              className="inline-flex h-14 items-center justify-center rounded-sm bg-hazard px-7 text-base font-semibold text-ink shadow-[inset_0_-3px_0_rgba(23,32,46,0.25)] transition-colors hover:bg-[#ffcd2e]"
            >
              See my projects
            </a>
            <a
              href="#contact"
              className="inline-flex h-14 items-center justify-center rounded-sm border border-ink px-7 text-base font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              Get in touch
            </a>
          </div>
        </div>

        {/* Portrait framed like a drawing viewport, with a title block underneath */}
        <figure className="lg:col-span-5">
          <div className="relative border border-ink bg-paper-deep p-2">
            <CornerMarks />
            <img
              src={PORTRAIT_URL}
              alt="Dinuka Nirman"
              width={1280}
              height={720}
              fetchPriority="high"
              className="aspect-[4/3] w-full object-cover object-[78%_50%] sm:aspect-[5/4] lg:aspect-[4/5]"
            />
          </div>
          <dl className="grid grid-cols-2 border-x border-b border-ink text-[14px]">
            {TITLE_BLOCK.map((row, i) => (
              <div
                key={row.label}
                className={`px-3 py-2.5 ${i % 2 === 0 ? "border-r border-ink" : ""} ${
                  i < 2 ? "border-b border-ink" : ""
                }`}
              >
                <dt className="font-narrow text-[12px] text-graphite">{row.label}</dt>
                <dd className="mt-0.5 font-medium leading-snug text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
        </figure>
      </div>
    </section>
  );
}

function CornerMarks() {
  const base = "pointer-events-none absolute size-4 border-ink";
  return (
    <>
      <span aria-hidden className={`${base} -left-2 -top-2 border-l-2 border-t-2`} />
      <span aria-hidden className={`${base} -right-2 -top-2 border-r-2 border-t-2`} />
      <span aria-hidden className={`${base} -bottom-2 -left-2 border-b-2 border-l-2`} />
      <span aria-hidden className={`${base} -bottom-2 -right-2 border-b-2 border-r-2`} />
    </>
  );
}
