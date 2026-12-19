import type { ReactNode } from "react";

export function Section({
  id,
  title,
  intro,
  children,
  className = "",
}: {
  id: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <header className="mb-10 border-t-2 border-ink pt-6 md:mb-14 md:grid md:grid-cols-12 md:gap-10">
          <h2
            className={`font-wide text-[clamp(2rem,5vw,3.25rem)] font-extrabold leading-[1.02] text-ink ${intro ? "md:col-span-5" : "md:col-span-12"}`}
          >
            {title}
          </h2>
          {intro && (
            <p className="mt-4 max-w-[38rem] text-lg leading-relaxed text-graphite md:col-span-7 md:mt-2">
              {intro}
            </p>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}
