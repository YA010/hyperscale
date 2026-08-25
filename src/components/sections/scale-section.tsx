import { RevealSection } from "./reveal-section"
import { Badge } from "@/components/ui/badge"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"

const GDP_DATA = [
  { era: "Agrarian", gdp: 0.6, label: "~1800" },
  { era: "1st IR", gdp: 2.5, label: "~1900" },
  { era: "2nd IR", gdp: 8, label: "~1950" },
  { era: "Digital", gdp: 25, label: "~2000" },
  { era: "Automation", gdp: 100, label: "~2025" },
  { era: "Hyperscale", gdp: 400, label: "Near Future" },
]

const chartConfig = {
  gdp: { label: "GDP (T$)", color: "var(--chart-1)" },
} satisfies ChartConfig

export function ScaleSection() {
  return (
    <RevealSection id="scale">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-3xl">
          <Badge variant="outline" className="reveal-card mb-6 rounded-full border-primary/30 text-primary">
            05 — GDP at Scale
          </Badge>
          <h2 className="reveal-heading font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Orders of magnitude,<br className="hidden sm:block" /> not percentages.
          </h2>
          <p className="reveal-body mt-6 text-lg text-muted-foreground">
            When the cost of capital, labor, and energy all fall simultaneously,
            the output ceiling doesn't rise linearly — it explodes. We're not
            talking about 2× growth. We're talking about 10×, 100×, the kind of
            civilizational leap that redefines what's possible.
          </p>
        </div>

        <div className="reveal-chart rounded-3xl border border-border/40 bg-card/50 p-6 backdrop-blur-sm sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-foreground">
                Global GDP — Trillion USD (logarithmic feel)
              </div>
              <div className="text-xs text-muted-foreground">
                Each era multiplies output by an order of magnitude
              </div>
            </div>
            <div className="rounded-full bg-primary/15 px-4 py-1.5 text-sm font-medium text-primary">
              600× since 1800
            </div>
          </div>
          <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
            <BarChart data={GDP_DATA} accessibilityLayer>
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="era"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                tickFormatter={(v) => `${v}T`}
              />
              <ChartTooltip
                content={<ChartTooltipContent />}
                cursor={{ fill: "var(--muted)", opacity: 0.3 }}
              />
              <Bar
                dataKey="gdp"
                fill="var(--color-gdp)"
                radius={[12, 12, 0, 0]}
              />
            </BarChart>
          </ChartContainer>
        </div>
      </div>
    </RevealSection>
  )
}
