export function SiteNav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-full border border-border bg-card/60 px-6 py-3 backdrop-blur-xl">
        <a href="#top" className="font-display text-lg font-bold">
          Interview<span className="text-gradient">X</span>
        </a>
        <nav className="hidden gap-7 font-mono text-xs uppercase tracking-widest text-muted-foreground sm:flex">
          <a href="#challenge" className="transition-colors hover:text-foreground">
            Challenge
          </a>
          <a href="#curriculum" className="transition-colors hover:text-foreground">
            Curriculum
          </a>
          <a href="#interview" className="transition-colors hover:text-foreground">
            Demo
          </a>
        </nav>
        <a
          href="#interview"
          className="rounded-full bg-primary px-5 py-2 text-xs font-semibold text-primary-foreground transition-transform hover:scale-105"
        >
          Try it
        </a>
      </div>
    </header>
  );
}
