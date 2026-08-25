import { useEffect, useRef } from "react"
import gsap from "gsap"

export function Hero() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 2.6 })
      tl.from(".hero-eyebrow", {
        opacity: 0,
        y: 20,
        duration: 0.8,
        ease: "power3.out",
      })
        .from(
          ".hero-line",
          {
            opacity: 0,
            y: 40,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out",
          },
          "-=0.4"
        )
        .from(
          ".hero-sub",
          {
            opacity: 0,
            y: 20,
            duration: 0.8,
            ease: "power3.out",
          },
          "-=0.5"
        )
        .from(
          ".hero-scroll",
          {
            opacity: 0,
            y: -10,
            duration: 0.6,
            ease: "power2.out",
          },
          "-=0.3"
        )

      gsap.to(".hero-orb", {
        y: -30,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      })
      gsap.to(".hero-orb-2", {
        y: 40,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="top"
      ref={rootRef}
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* Background orbs */}
      <div className="hero-orb pointer-events-none absolute -top-20 -left-20 size-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="hero-orb-2 pointer-events-none absolute bottom-0 right-0 size-[28rem] rounded-full bg-chart-3/10 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,var(--background)_75%)]" />

      <div className="relative z-10 flex max-w-5xl flex-col items-center text-center">
        <div className="hero-eyebrow mb-8 inline-flex items-center gap-2 rounded-full border border-border/50 bg-card/50 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground backdrop-blur-sm">
          <span className="size-1.5 animate-pulse rounded-full bg-primary" />
          The Coming Hyperscale Buildout
        </div>

        <h1 className="font-serif text-5xl leading-[1.05] tracking-tight text-foreground sm:text-7xl md:text-8xl">
          <span className="hero-line block glow-text">The cost to build</span>
          <span className="hero-line block text-primary glow-text">civilization</span>
          <span className="hero-line block">has collapsed.</span>
        </h1>

        <p className="hero-sub mt-8 max-w-2xl text-lg text-muted-foreground sm:text-xl">
          Industrialization used to take generations. Now it takes years. With
          robotics, modular construction, and solar at a fraction of historic
          cost, GDP can scale by orders of magnitude.
        </p>

        <div className="hero-scroll mt-16 flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-xs uppercase tracking-[0.3em]">Scroll</span>
          <div className="flex h-10 w-6 justify-center rounded-full border border-border/60 p-1">
            <div className="h-2 w-1 animate-bounce rounded-full bg-primary" />
          </div>
        </div>
      </div>
    </section>
  )
}
