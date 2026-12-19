import type { Milestone } from "@/lib/projectData";

/** One segment per milestone: done, in progress (pulsing) or still to come. */
export function ProgressBar({ milestones }: { milestones: Milestone[] }) {
  const done = milestones.filter((m) => m.status === "done").length;
  return (
    <div>
      <div className="flex items-baseline justify-between text-[14px]">
        <span className="text-dim">Milestones</span>
        <span className="font-mono text-text">
          {done}/{milestones.length} done
        </span>
      </div>
      <ol
        className="mt-2.5 flex gap-1"
        aria-label={`${done} of ${milestones.length} milestones done`}
      >
        {milestones.map((m) => (
          <li
            key={m.label}
            title={m.label}
            className={`h-2 flex-1 rounded-full ${
              m.status === "done"
                ? "bg-signal"
                : m.status === "active"
                  ? "animate-pulse bg-scan"
                  : "bg-white/10"
            }`}
          />
        ))}
      </ol>
    </div>
  );
}
