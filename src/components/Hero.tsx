import { usePointer } from "@/hooks/use-motion";
import brainVideo from "@/assets/brain-reveal.mp4.asset.json";
import brainPoster from "@/assets/brain-box.jpg.asset.json";

export function Hero() {
  const p = usePointer();

  return (
    <section className="relative grain min-h-screen overflow-hidden">
      {/* 4K-ready cinematic reveal video, parallaxed with the cursor */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-[-6%] transition-transform duration-300 ease-out will-change-transform"
          style={{
            transform: `translate3d(${p.x * -26}px, ${p.y * -26}px, 0) scale(1.08)`,
            backgroundImage: `url(${brainPoster.url})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <video
            className="h-full w-full object-cover"
            src={brainVideo.url}
            poster={brainPoster.url}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
          />
        </div>
        <div className="absolute inset-0 bg-background/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-background/20" />


        <div
          className="halo pointer-events-none absolute h-[70vmax] w-[70vmax] opacity-60 transition-transform duration-500 ease-out"
          style={{
            left: "50%",
            top: "42%",
            transform: `translate(-50%, -50%) translate3d(${p.x * 60}px, ${p.y * 60}px, 0)`,
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-28">
        <div
          className="max-w-3xl transition-transform duration-500 ease-out"
          style={{ transform: `translate3d(${p.x * 12}px, ${p.y * 8}px, 0)` }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.22em] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-primary-glow" />
            AI Interview Agent
          </span>

          <h1 className="mt-7 text-5xl font-bold leading-[0.95] sm:text-7xl lg:text-8xl">
            Interview<span className="text-gradient">X</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            An interviewer that has already read your work. It questions graduates of the
            31-day AI Cohort on the missions they actually shipped — then judges the answers
            and hands back a scorecard.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#interview"
              className="glow-ring group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-transform duration-200 hover:scale-[1.04]"
            >
              Start a live interview
              <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </a>
            <a
              href="#curriculum"
              className="inline-flex items-center rounded-full border border-border bg-card/50 px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
            >
              Explore the curriculum
            </a>
          </div>

          <dl className="mt-16 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
            {[
              { k: "31", v: "day curriculum" },
              { k: "8", v: "modules mapped" },
              { k: "8+", v: "grounded questions" },
            ].map((s) => (
              <div key={s.v}>
                <dt className="font-display text-3xl font-bold text-foreground">{s.k}</dt>
                <dd className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  {s.v}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
