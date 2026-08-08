export function SiteFooter() {
  return (
    <footer className="relative grain border-t border-border py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-display text-3xl font-bold">
            Interview<span className="text-gradient">X</span>
          </p>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Interviews grounded in what a candidate actually built.
          </p>
        </div>
        <nav className="flex gap-6 font-mono text-xs uppercase tracking-widest text-muted-foreground">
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
      </div>
    </footer>
  );
}
