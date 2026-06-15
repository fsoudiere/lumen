"use client"

import { useState, useEffect } from "react"
import {
  Bar,
  Line,
  ComposedChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts"
import { ArrowUpRight, TrendingUp, AlertTriangle } from "lucide-react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import {
  revenueMetrics,
  revenueChannelSeries,
  distributionAlerts,
  formatCurrency,
} from "@/lib/dashboard-data"

const toneStyles: Record<string, string> = {
  success: "text-success",
  warning: "text-primary",
  destructive: "text-destructive",
}

export function RevenueView() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  return (
    <section className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {revenueMetrics.map((metric) => (
          <Card
            key={metric.id}
            className="gap-0 rounded-xl border-border bg-card p-5 transition-colors hover:border-primary/40"
          >
            <div className="flex items-start justify-between">
              <p className="text-sm font-medium text-foreground/90 text-pretty">{metric.label}</p>
              <span className="flex items-center gap-0.5 text-xs font-medium text-success">
                <ArrowUpRight className="h-3.5 w-3.5" />
                {metric.delta}
              </span>
            </div>
            <p className={cn("mt-4 text-3xl font-semibold tracking-tight tabular-nums", toneStyles[metric.tone])}>
              {metric.value}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">{metric.subtext}</p>
          </Card>
        ))}
      </div>

      <Card className="rounded-xl border-border bg-card p-5">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-sm font-semibold tracking-tight">Direct Bookings vs. OTA Commissions</h2>
            <p className="text-xs text-muted-foreground">Trailing 12 months · $ thousands</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-success" /> Direct bookings
            </span>
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-primary" /> OTA commissions
            </span>
          </div>
        </div>

        <div className="mt-6 h-[400px] w-full min-w-0 block relative">
          {isMounted && (
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={revenueChannelSeries} margin={{ left: -16, right: 8, top: 8 }}>
                <CartesianGrid stroke="oklch(1 0 0 / 6%)" vertical={false} />
                <XAxis
                  dataKey="month"
                  stroke="oklch(0.65 0.005 285)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  yAxisId="left"
                  stroke="oklch(0.65 0.005 285)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="oklch(0.65 0.005 285)"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  cursor={{ fill: "oklch(1 0 0 / 5%)" }}
                  contentStyle={{
                    background: "oklch(0.205 0.004 285)",
                    border: "1px solid oklch(1 0 0 / 12%)",
                    borderRadius: "0.625rem",
                    fontSize: "12px",
                    color: "oklch(0.97 0.002 285)",
                  }}
                  labelStyle={{ color: "oklch(0.65 0.005 285)" }}
                />
                <Bar
                  yAxisId="left"
                  dataKey="direct"
                  name="Direct bookings"
                  fill="oklch(0.7 0.15 162)"
                  radius={[4, 4, 0, 0]}
                  barSize={14}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="ota"
                  name="OTA commissions"
                  stroke="oklch(0.78 0.13 78)"
                  strokeWidth={2}
                  dot={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          )}
        </div>
      </Card>

      <Card className="gap-0 rounded-xl border-border bg-card p-0">
        <div className="flex items-center gap-2 border-b border-border p-5">
          <TrendingUp className="h-4 w-4 text-primary" />
          <div>
            <h2 className="text-sm font-semibold tracking-tight">Distribution Channel Disparities</h2>
            <p className="text-xs text-muted-foreground">Active pricing actions to recover margin</p>
          </div>
        </div>
        <ul className="divide-y divide-border">
          {distributionAlerts.map((alert) => (
            <li
              key={alert.id}
              className="group flex items-start gap-4 px-5 py-4 transition-colors hover:bg-secondary/40"
            >
              <div
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                  alert.severity === "high"
                    ? "bg-destructive/15 text-destructive"
                    : "bg-primary/15 text-primary",
                )}
              >
                <AlertTriangle className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-pretty">{alert.title}</p>
                  <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                    {alert.channel}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground text-pretty">{alert.detail}</p>
              </div>
              <div className="hidden shrink-0 text-right sm:block">
                <p className="text-sm font-semibold tabular-nums text-destructive">
                  {formatCurrency(alert.impact)}
                </p>
                <p className="text-[11px] text-muted-foreground">recoverable</p>
              </div>
              <button className="hidden shrink-0 items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 md:inline-flex">
                Rebalance
              </button>
            </li>
          ))}
        </ul>
      </Card>
    </section>
  )
}
