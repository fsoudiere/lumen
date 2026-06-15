"use client"

import { useState, useEffect } from "react"
import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { Card } from "@/components/ui/card"
import { monthlyLeakage } from "@/lib/dashboard-data"

export function LeakageChart() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  return (
    <Card className="rounded-xl border-border bg-card p-5">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-sm font-semibold tracking-tight">Recovery vs. Leakage</h2>
          <p className="text-xs text-muted-foreground">Trailing 12 months · $ thousands</p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-success" /> Recovered
          </span>
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-primary" /> Leakage
          </span>
        </div>
      </div>

      <div className="mt-6 h-[350px] w-full min-w-0 block relative">
        {isMounted && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyLeakage} margin={{ left: -20, right: 8, top: 8 }}>
              <defs>
                <linearGradient id="recovered" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.7 0.15 162)" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="oklch(0.7 0.15 162)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="leakage" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.78 0.13 78)" stopOpacity={0.35} />
                  <stop offset="100%" stopColor="oklch(0.78 0.13 78)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="month"
                stroke="oklch(0.65 0.005 285)"
                fontSize={11}
                tickLine={false}
                axisLine={false}
              />
              <YAxis stroke="oklch(0.65 0.005 285)" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip
                cursor={{ stroke: "oklch(1 0 0 / 15%)" }}
                contentStyle={{
                  background: "oklch(0.205 0.004 285)",
                  border: "1px solid oklch(1 0 0 / 12%)",
                  borderRadius: "0.625rem",
                  fontSize: "12px",
                  color: "oklch(0.97 0.002 285)",
                }}
                labelStyle={{ color: "oklch(0.65 0.005 285)" }}
              />
              <Area
                type="monotone"
                dataKey="recovered"
                stroke="oklch(0.7 0.15 162)"
                strokeWidth={2}
                fill="url(#recovered)"
              />
              <Area
                type="monotone"
                dataKey="leakage"
                stroke="oklch(0.78 0.13 78)"
                strokeWidth={2}
                fill="url(#leakage)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </Card>
  )
}
