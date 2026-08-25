import { useEffect, useRef, useState } from "react"
import gsap from "gsap"

export function LoadingScreen() {
  const overlayRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const counter = counterRef.current
    const bar = barRef.current
    const overlay = overlayRef.current
    if (!counter || !bar || !overlay) return

    const obj = { val: 0 }
    const tl = gsap.timeline()

    tl.to(obj, {
      val: 100,
      duration: 2.2,
      ease: "power2.inOut",
      onUpdate: () => {
        counter.textContent = String(Math.round(obj.val)).padStart(3, "0")
      },
    })
      .to(
        bar,
        {
          width: "100%",
          duration: 2.2,
          ease: "power2.inOut",
        },
        0
      )
      .to(counter, {
        opacity: 0,
        y: -20,
        duration: 0.4,
        ease: "power2.in",
      })
      .to(
        bar,
        {
          opacity: 0,
          duration: 0.3,
        },
        "<"
      )
      .to(overlay, {
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        onComplete: () => setDone(true),
      })

    return () => {
      tl.kill()
    }
  }, [])

  if (done) return null

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-background"
    >
      <div className="flex flex-col items-center gap-8">
        <div className="relative">
          <div className="h-16 w-16 rounded-full border-2 border-primary/20" />
          <div className="absolute inset-0 h-16 w-16 animate-spin rounded-full border-2 border-transparent border-t-primary [animation-duration:1.2s]" />
        </div>
        <div ref={counterRef} className="font-serif text-6xl text-foreground tabular-nums">
          000
        </div>
        <div className="h-px w-48 overflow-hidden rounded-full bg-muted">
          <div
            ref={barRef}
            className="h-full w-0 rounded-full bg-primary"
          />
        </div>
        <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Scaling Civilization
        </div>
      </div>
    </div>
  )
}
