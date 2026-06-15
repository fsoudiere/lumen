import { ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { leakageMetrics, formatCurrency } from "@/lib/dashboard-data"

const severityStyles: Record<string, string> = {
  high: "bg-destructive/15 text-destructive",
  medium: "bg-primary/15 text-primary",
  low: "bg-success/15 text-success",
}

export function LeakageCards() {
  const total = leakageMetrics.reduce((sum, m) => sum + m.amount, 0)

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-sm font-semibold tracking-tight">Revenue Leakage</h2>
          <p className="text-xs text-muted-foreground">
            Detected exposure this period · {formatCurrency(total)} total
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {leakageMetrics.map((metric) => {
          const TrendIcon = metric.trend === "up" ? ArrowUpRight : ArrowDownRight
          return (
            <Card
              key={metric.id}
              className="gap-0 rounded-xl border-border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <div className="flex items-start justify-between">
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide",
                    severityStyles[metric.severity],
                  )}
                >
                  {metric.severity}
                </span>
                <div
                  className={cn(
                    "flex items-center gap-0.5 text-xs font-medium",
                    metric.trend === "up" ? "text-destructive" : "text-success",
                  )}
                >
                  <TrendIcon className="h-3.5 w-3.5" />
                  {metric.delta}%
                </div>
              </div>

              <p className="mt-4 text-2xl font-semibold tracking-tight">
                {formatCurrency(metric.amount)}
              </p>
              <p className="mt-1 text-sm font-medium text-foreground/90">{metric.label}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{metric.detail}</p>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
