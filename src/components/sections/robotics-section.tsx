import { RevealSection } from "./reveal-section"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Bot, Factory, Cpu, Boxes } from "lucide-react"

const FEATURES = [
  {
    icon: Bot,
    title: "Robotic Assembly",
    desc: "Humanoid and industrial robots work around the clock, assembling structures and components with sub-millimeter precision.",
  },
  {
    icon: Factory,
    title: "Modular Construction",
    desc: "Entire buildings are manufactured in factories as standardized modules, then snapped together on-site in days.",
  },
  {
    icon: Cpu,
    title: "AI-Driven Design",
    desc: "Generative design and simulation optimize every component before a single bolt is placed, eliminating waste.",
  },
  {
    icon: Boxes,
    title: "Supply Chain at Scale",
    desc: "Standardized, mass-produced modules mean supply chains scale linearly — no bespoke engineering for every project.",
  },
]

export function RoboticsSection() {
  return (
    <RevealSection id="robotics">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-3xl">
          <Badge variant="outline" className="reveal-card mb-6 rounded-full border-primary/30 text-primary">
            03 — The Robotics Revolution
          </Badge>
          <h2 className="reveal-heading font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Robots don't sleep.<br className="hidden sm:block" /> They don't unionize either.
          </h2>
          <p className="reveal-body mt-6 text-lg text-muted-foreground">
            The marginal cost of labor is trending toward zero. Automated
            factories, robotic construction crews, and modular building systems
            mean that the physical world can now be built with the economics of
            software — copy, paste, scale.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <Card
              key={f.title}
              className="reveal-card gradient-border rounded-3xl border-border/40"
            >
              <CardContent className="flex flex-col gap-4 p-8">
                <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/15">
                  <f.icon className="size-6 text-primary" />
                </div>
                <div className="text-xl font-medium text-foreground">{f.title}</div>
                <div className="text-sm leading-relaxed text-muted-foreground">{f.desc}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </RevealSection>
  )
}
