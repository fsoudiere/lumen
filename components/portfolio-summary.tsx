import { ArrowDownRight } from "lucide-react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type SummaryMetric = {
  id: string
  label: string
  value: string
  subtext: string
  tone: "warning" | "destructive" | "default"
  delta?: string
}

const summaryMetrics: SummaryMetric[] = [
  {
    id: "health",
    label: "Portfolio Health Average",
    value: "7.71",
    subtext: "Below 8.0 OTA threshold",
    tone: "warning",
  },
  {
    id: "algo-tax",
    label: "Est. Algorithm Tax",
    value: "-$4,200/mo",
    subtext: "Ranking penalty from poor signals",
    tone: "destructive",
  },
  {
    id: "churn",
    label: "Unresolved Guest Churn",
    value: "22.5%",
    subtext: "Repeat-stay drop vs. benchmark",
    tone: "default",
    delta: "3.1%",
  },
]

const toneStyles: Record<SummaryMetric["tone"], string> = {
  warning: "text-primary",
  destructive: "text-destructive",
  default: "text-foreground",
}

export function PortfolioSummary() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {summaryMetrics.map((metric) => (
        <Card
          key={metric.id}
          className="gap-0 rounded-xl border-border bg-card p-5 transition-colors hover:border-primary/40"
        >
          <div className="flex items-start justify-between">
            <p className="text-sm font-medium text-foreground/90">{metric.label}</p>
            {metric.delta && (
              <span className="flex items-center gap-0.5 text-xs font-medium text-destructive">
                <ArrowDownRight className="h-3.5 w-3.5" />
                {metric.delta}
              </span>
            )}
          </div>
          <p className={cn("mt-4 text-3xl font-semibold tracking-tight tabular-nums", toneStyles[metric.tone])}>
            {metric.value}
            {metric.id === "health" && (
              <span className="ml-1 text-base font-normal text-muted-foreground">/ 10</span>
            )}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{metric.subtext}</p>
        </Card>
      ))}
    </div>
  )
}
