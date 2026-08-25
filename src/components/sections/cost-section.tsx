import { RevealSection } from "./reveal-section"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const STATS = [
  { value: "100×", label: "Cheaper than 1900", sub: "Real cost per unit of industrial output" },
  { value: "−99%", label: "Cost collapse", sub: "Inflation-adjusted capital intensity" },
  { value: "10×", label: "Output per worker", sub: "Since the second industrial revolution" },
]

export function CostSection() {
  return (
    <RevealSection id="cost">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-3xl">
          <Badge variant="outline" className="reveal-card mb-6 rounded-full border-primary/30 text-primary">
            01 — The Cost Collapse
          </Badge>
          <h2 className="reveal-heading font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Industrializing a nation used to be<br className="hidden sm:block" /> a century of capital.
          </h2>
          <p className="reveal-body mt-6 text-lg text-muted-foreground">
            In 1900, building the steel mills, railroads, and power plants to
            industrialize required staggering capital and decades of effort.
            Today, the same productive capacity costs a tiny fraction — in real
            terms — and arrives in months, not generations.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          {STATS.map((s) => (
            <Card
              key={s.label}
              className="reveal-stat gradient-border rounded-3xl border-border/40"
            >
              <CardContent className="flex flex-col gap-2 p-8">
                <div className="font-serif text-5xl text-primary glow-text">{s.value}</div>
                <div className="text-sm font-medium text-foreground">{s.label}</div>
                <div className="text-sm text-muted-foreground">{s.sub}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </RevealSection>
  )
}
