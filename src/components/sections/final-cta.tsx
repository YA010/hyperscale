import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

export function FinalCTA() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".cta-line", {
        opacity: 0,
        y: 60,
        duration: 1.2,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      })
      gsap.from(".cta-sub", {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      })
      gsap.to(".cta-orb", {
        scale: 1.3,
        opacity: 0.15,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative overflow-hidden px-6 py-32">
      <div className="cta-orb pointer-events-none absolute left-1/2 top-1/2 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <h2 className="font-serif text-5xl leading-[1.1] tracking-tight text-foreground sm:text-6xl md:text-7xl">
          <span className="cta-line block glow-text">The next industrial</span>
          <span className="cta-line block text-primary glow-text">revolution</span>
          <span className="cta-line block">is already here.</span>
        </h2>
        <p className="cta-sub mt-8 max-w-2xl text-lg text-muted-foreground sm:text-xl">
          Cheap energy. Cheap labor. Cheap capital. The constraints that defined
          the last 200 years are dissolving. What we build next is limited only
          by ambition.
        </p>
      </div>
    </section>
  )
}
