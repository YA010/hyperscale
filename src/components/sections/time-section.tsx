import { RevealSection } from "./reveal-section"
import { Badge } from "@/components/ui/badge"

const TIMELINE = [
  { era: "1800s", label: "First Industrial Revolution", time: "80–100 years", desc: "Steam, coal, iron. Britain took a century to fully industrialize." },
  { era: "1900s", label: "Second Industrial Revolution", time: "40–60 years", desc: "Steel, electricity, mass production. The US industrialized in two generations." },
  { era: "1960s", label: "Asian Tiger Buildout", time: "20–30 years", desc: "South Korea went from agrarian to industrial powerhouse in a single generation." },
  { era: "2020s", label: "Modular & Automated", time: "5–10 years", desc: "Pre-fabricated factories, robotic assembly, and standardized modules compress the timeline further." },
]

export function TimeSection() {
  return (
    <RevealSection id="time">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-3xl">
          <Badge variant="outline" className="reveal-card mb-6 rounded-full border-primary/30 text-primary">
            02 — Time Compression
          </Badge>
          <h2 className="reveal-heading font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
            What took a century<br className="hidden sm:block" /> now takes a decade.
          </h2>
          <p className="reveal-body mt-6 text-lg text-muted-foreground">
            Each industrial revolution compressed the timeline. The next one —
            driven by automation and modular construction — will compress it
            again. A nation could industrialize in the time it takes to build a
            single factory a century ago.
          </p>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent sm:left-1/2" />

          <div className="flex flex-col gap-12">
            {TIMELINE.map((item, i) => (
              <div
                key={item.era}
                className={`reveal-card relative flex items-start gap-6 ${
                  i % 2 === 0 ? "sm:flex-row-reverse sm:text-right" : ""
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 top-2 z-10 size-3 -translate-x-1/2 rounded-full bg-primary ring-4 ring-background sm:left-1/2" />

                {/* Spacer for desktop alternating layout */}
                <div className="hidden flex-1 sm:block" />

                <div className="flex-1 pl-12 sm:pl-0">
                  <div className="rounded-3xl border border-border/40 bg-card/50 p-6 backdrop-blur-sm">
                    <div className="mb-1 text-xs uppercase tracking-[0.2em] text-primary">
                      {item.era}
                    </div>
                    <div className="text-lg font-medium text-foreground">{item.label}</div>
                    <div className="mt-1 font-serif text-2xl text-primary">{item.time}</div>
                    <div className="mt-2 text-sm text-muted-foreground">{item.desc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  )
}
