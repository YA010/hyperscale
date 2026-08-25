import { RevealSection } from "./reveal-section"
import { Badge } from "@/components/ui/badge"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"

const SOLAR_DATA = [
  { year: "2010", cost: 4.0 },
  { year: "2012", cost: 2.8 },
  { year: "2014", cost: 1.8 },
  { year: "2016", cost: 1.0 },
  { year: "2018", cost: 0.55 },
  { year: "2020", cost: 0.38 },
  { year: "2022", cost: 0.22 },
  { year: "2024", cost: 0.15 },
  { year: "2026", cost: 0.10 },
]

const chartConfig = {
  cost: { label: "$/Watt", color: "var(--chart-1)" },
} satisfies ChartConfig

export function EnergySection() {
  return (
    <RevealSection id="energy">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 max-w-3xl">
          <Badge variant="outline" className="reveal-card mb-6 rounded-full border-primary/30 text-primary">
            04 — Solar PV & Energy Abundance
          </Badge>
          <h2 className="reveal-heading font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Energy is no longer<br className="hidden sm:block" /> the bottleneck.
          </h2>
          <p className="reveal-body mt-6 text-lg text-muted-foreground">
            Solar PV module costs have fallen by over 99% since 2010. At the same
            time, efficiency has improved dramatically. Cheap, abundant energy
            removes the single greatest constraint on industrial scale. When
            power is nearly free, everything downstream gets cheaper too.
          </p>
        </div>

        <div className="reveal-chart rounded-3xl border border-border/40 bg-card/50 p-6 backdrop-blur-sm sm:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-foreground">
                Solar PV Cost — $ per Watt
              </div>
              <div className="text-xs text-muted-foreground">
                Inflation-adjusted, global average
              </div>
            </div>
            <div className="rounded-full bg-primary/15 px-4 py-1.5 text-sm font-medium text-primary">
              −97.5%
            </div>
          </div>
          <ChartContainer config={chartConfig} className="min-h-[280px] w-full">
            <AreaChart data={SOLAR_DATA} accessibilityLayer>
              <defs>
                <linearGradient id="solarFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-cost)" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="var(--color-cost)" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="year"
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
                tickFormatter={(v) => `$${v}`}
              />
              <ChartTooltip
                content={<ChartTooltipContent />}
                cursor={{ stroke: "var(--border)", strokeWidth: 1 }}
              />
              <Area
                type="monotone"
                dataKey="cost"
                stroke="var(--color-cost)"
                strokeWidth={2.5}
                fill="url(#solarFill)"
                dot={{ fill: "var(--color-cost)", r: 3 }}
                activeDot={{ r: 5 }}
              />
            </AreaChart>
          </ChartContainer>
        </div>
      </div>
    </RevealSection>
  )
}
