import type { ReactNode } from "react";
import { useFadeUp } from "./useFadeUp";

export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  const { ref, className } = useFadeUp<HTMLDivElement>();
  return (
    <section id={id} className="py-24 md:py-32 px-6">
      <div ref={ref} className={`mx-auto max-w-6xl ${className}`}>
        <div className="mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
            <span className="h-px w-8 bg-primary" /> {eyebrow}
          </div>
          <h2 className="mt-4 font-display font-bold text-4xl md:text-5xl">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}
