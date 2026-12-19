import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({
  id,
  index,
  title,
  intro,
  children,
  className = "",
}: {
  id: string;
  /** Section number shown beside the heading: the page reads as a sequence. */
  index: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative py-24 md:py-32 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal as="header" className="mb-12 md:mb-16">
          <p className="flex items-center gap-3 font-mono text-[13px] text-signal">
            <span>{index}</span>
            <span aria-hidden className="h-px w-10 bg-signal/50" />
          </p>
          <div className="mt-4 grid gap-5 md:grid-cols-12 md:items-end md:gap-10">
            <h2 className="text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-[1.02] text-text md:col-span-6">
              {title}
            </h2>
            {intro && (
              <p className="max-w-[36rem] text-lg leading-relaxed text-dim md:col-span-6">
                {intro}
              </p>
            )}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
