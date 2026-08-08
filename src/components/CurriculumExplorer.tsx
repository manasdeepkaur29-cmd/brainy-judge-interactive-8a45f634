import { useState } from "react";
import { curriculum, dayTypeColor, type DayType } from "@/data/curriculum";
import { useInView } from "@/hooks/use-motion";

const types: DayType[] = [
  "SETUP",
  "LEARN",
  "BUILD",
  "AI_CORE",
  "OPTIMIZE",
  "SHIP_IT",
  "CAPSTONE",
];

export function CurriculumExplorer() {
  const [filter, setFilter] = useState<DayType | "ALL">("ALL");
  const [open, setOpen] = useState<number | null>(6);
  const { ref, inView } = useInView<HTMLDivElement>(0.1);

  return (
    <section id="curriculum" className="relative border-t border-border py-28">
      <div ref={ref} className="mx-auto max-w-6xl px-6">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-primary-glow">
          Knowledge base
        </p>
        <h2 className="mt-4 max-w-2xl text-3xl font-bold sm:text-5xl">
          The 31-day curriculum the agent interviews against
        </h2>

        <div className="mt-8 flex flex-wrap gap-2">
          <button
            onClick={() => setFilter("ALL")}
            className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-widest transition-colors ${
              filter === "ALL"
                ? "border-primary bg-primary/15 text-foreground"
                : "border-border text-muted-foreground hover:bg-accent"
            }`}
          >
            All
          </button>
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-widest transition-colors ${
                filter === t
                  ? "border-primary bg-primary/15 text-foreground"
                  : "border-border text-muted-foreground hover:bg-accent"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-12 space-y-12">
          {curriculum.map((mod, mi) => {
            const days = mod.days.filter((d) => filter === "ALL" || d.type === filter);
            if (days.length === 0) return null;
            return (
              <div
                key={mod.id}
                className="transition-all duration-700"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "none" : "translateY(28px)",
                  transitionDelay: `${mi * 70}ms`,
                }}
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-sm text-muted-foreground">
                    M{String(mod.id).padStart(2, "0")}
                  </span>
                  <h3 className="text-xl font-semibold">{mod.name}</h3>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {days.map((d) => {
                    const isOpen = open === d.day;
                    return (
                      <button
                        key={d.day}
                        onClick={() => setOpen(isOpen ? null : d.day)}
                        className="glass-panel group rounded-2xl p-5 text-left transition-transform duration-200 hover:-translate-y-1 hover:border-primary/50"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="font-mono text-xs text-muted-foreground">
                            Day {d.day}
                          </span>
                          <span
                            className={`font-mono text-[10px] uppercase tracking-widest ${dayTypeColor[d.type]}`}
                          >
                            {d.type}
                          </span>
                        </div>
                        <p className="mt-2 font-display text-lg font-semibold">{d.title}</p>
                        <div
                          className="grid overflow-hidden transition-all duration-300"
                          style={{
                            gridTemplateRows: isOpen ? "1fr" : "0fr",
                            opacity: isOpen ? 1 : 0,
                          }}
                        >
                          <div className="min-h-0 pt-3">
                            <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                              Tools
                            </p>
                            <div className="mt-1.5 flex flex-wrap gap-1.5">
                              {d.tools.map((t) => (
                                <span
                                  key={t}
                                  className="rounded-md border border-border px-2 py-0.5 text-xs text-muted-foreground"
                                >
                                  {t}
                                </span>
                              ))}
                            </div>
                            <p className="mt-3 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                              Objectives
                            </p>
                            <ul className="mt-1.5 space-y-1 text-sm text-muted-foreground">
                              {d.objectives.map((o) => (
                                <li key={o}>— {o}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
