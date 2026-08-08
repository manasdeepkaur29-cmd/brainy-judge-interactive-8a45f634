import { usePointer, useScrollProgress } from "@/hooks/use-motion";

const traits = [
  "Critical Thinking",
  "Problem Solving",
  "Systems Thinking",
  "Technical Depth",
  "Communication",
  "Adaptability",
  "Decision-Making Under Pressure",
  "Debugging & Root-Cause Analysis",
];

const icons = ["◆", "◇", "▲", "●", "◈", "✦", "▣", "✕"];

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * Math.min(1, Math.max(0, t));
}

export function BrainSequence() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const p = usePointer();

  const split = lerp(0, 1, (progress - 0.08) / 0.5);
  const spin = progress * 420;
  const core = lerp(0, 1, (progress - 0.2) / 0.4);

  return (
    <section id="challenge" className="relative">
      <div ref={ref} className="relative h-[440vh]">
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <div className="halo pointer-events-none absolute left-1/2 top-1/2 h-[60vmax] w-[60vmax] -translate-x-1/2 -translate-y-1/2 opacity-40" />

          <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-[1.05fr_0.95fr]">
            {/* Brain stage */}
            <div className="relative flex h-[46vh] items-center justify-center lg:h-[62vh]">
              <div
                className="relative h-[300px] w-[300px] transition-transform duration-200 ease-out sm:h-[420px] sm:w-[420px]"
                style={{
                  transform: `translate3d(${p.x * 18}px, ${p.y * 18}px, 0) perspective(1000px) rotateX(${p.y * -7}deg) rotateY(${p.x * 10}deg)`,
                }}
              >
                {/* inner glowing neural core, revealed as hemispheres split */}
                <div
                  className="absolute inset-[18%] rounded-full"
                  style={{
                    opacity: core,
                    background:
                      "radial-gradient(circle at 50% 50%, var(--primary-glow), color-mix(in oklab, var(--primary) 40%, transparent) 55%, transparent 72%)",
                    filter: "blur(2px)",
                    transform: `scale(${0.75 + core * 0.35})`,
                  }}
                />
                <svg
                  viewBox="0 0 400 400"
                  className="absolute inset-0 h-full w-full"
                  style={{ transform: `rotate(${spin * 0.15}deg)`, opacity: core }}
                >
                  {Array.from({ length: 26 }).map((_, i) => {
                    const a = (i / 26) * Math.PI * 2;
                    const r = 60 + (i % 5) * 16;
                    return (
                      <g key={i}>
                        <line
                          x1={200}
                          y1={200}
                          x2={200 + Math.cos(a) * r}
                          y2={200 + Math.sin(a) * r}
                          stroke="var(--primary-glow)"
                          strokeOpacity={0.35}
                          strokeWidth={1}
                        />
                        <circle
                          cx={200 + Math.cos(a) * r}
                          cy={200 + Math.sin(a) * r}
                          r={2.4}
                          fill="var(--primary-glow)"
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* hemispheres */}
                {(["left", "right"] as const).map((side) => (
                  <div
                    key={side}
                    className="absolute inset-0 overflow-hidden"
                    style={{
                      clipPath:
                        side === "left" ? "inset(0 50% 0 0)" : "inset(0 0 0 50%)",
                      transform: `translateX(${(side === "left" ? -1 : 1) * split * 26}%) rotate(${(side === "left" ? -1 : 1) * split * 8}deg)`,
                      transition: "transform 90ms linear",
                    }}
                  >
                    <div
                      className="glow-ring absolute inset-[10%] rounded-[46%_54%_50%_50%/54%_46%_54%_46%] border border-border"
                      style={{
                        background:
                          "radial-gradient(circle at 35% 30%, color-mix(in oklab, var(--primary) 55%, transparent), color-mix(in oklab, var(--background) 88%, transparent) 72%)",
                      }}
                    />
                  </div>
                ))}

                {/* orbiting rings */}
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="absolute inset-0 rounded-full border border-primary/25"
                    style={{
                      transform: `rotateX(72deg) rotateZ(${spin + i * 60}deg) scale(${1.05 + i * 0.12})`,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Scroll-synced labels */}
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-primary-glow">
                The Challenge
              </p>
              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-5xl">
                A transcript never tells you
                <span className="text-gradient"> how someone thinks.</span>
              </h2>
              <p className="mt-5 max-w-md text-muted-foreground">
                Scroll to open the brain. InterviewX reads a candidate's real mission
                history — passes, retries, skips — and interrogates the eight signals that
                actually predict engineering judgement.
              </p>

              <ul className="mt-8 space-y-2.5">
                {traits.map((t, i) => {
                  const start = 0.14 + i * 0.085;
                  const local = Math.min(1, Math.max(0, (progress - start) / 0.07));
                  return (
                    <li
                      key={t}
                      className="glass-panel flex items-center gap-3 rounded-xl px-4 py-2.5"
                      style={{
                        opacity: local,
                        transform: `translate3d(${(1 - local) * 26}px, ${(1 - local) * 14}px, 0)`,
                      }}
                    >
                      <span className="font-mono text-sm text-primary-glow">{icons[i]}</span>
                      <span className="text-sm font-medium">{t}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
