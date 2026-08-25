export function Footer() {
  return (
    <footer className="border-t border-border/40 px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-full bg-primary/15">
            <div className="size-2.5 rounded-full bg-primary" />
          </div>
          <span className="font-serif text-base text-foreground">HyperScale</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <a href="#cost" className="transition-colors hover:text-foreground">Cost</a>
          <a href="#time" className="transition-colors hover:text-foreground">Time</a>
          <a href="#robotics" className="transition-colors hover:text-foreground">Robotics</a>
          <a href="#energy" className="transition-colors hover:text-foreground">Energy</a>
          <a href="#scale" className="transition-colors hover:text-foreground">Scale</a>
        </div>
        <div className="text-xs text-muted-foreground">
          © 2026 HyperScale. A thought experiment.
        </div>
      </div>
    </footer>
  )
}
