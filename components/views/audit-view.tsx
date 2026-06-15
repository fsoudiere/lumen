"use client"

import { useState } from "react"
import { AlertTriangle, Quote, Sparkles } from "lucide-react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { ExecutionMethods } from "@/components/execution-methods"
import { auditLedger, formatCurrency, type AuditSeverity } from "@/lib/dashboard-data"

const severityConfig: Record<AuditSeverity, { label: string; cls: string; dot: string }> = {
  high: { label: "High", cls: "bg-destructive/15 text-destructive", dot: "bg-destructive" },
  medium: { label: "Medium", cls: "bg-primary/15 text-primary", dot: "bg-primary" },
  low: { label: "Low", cls: "bg-success/15 text-success", dot: "bg-success" },
}

export function AuditView() {
  const [activeId, setActiveId] = useState(auditLedger[0].id)
  const active = auditLedger.find((a) => a.id === activeId) ?? auditLedger[0]
  const cfg = severityConfig[active.severity]

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Left ledger */}
      <Card className="gap-0 rounded-xl border-border bg-card p-0 lg:col-span-1">
        <div className="border-b border-border p-5">
          <h2 className="text-sm font-semibold tracking-tight">Flagged Alerts Ledger</h2>
          <p className="text-xs text-muted-foreground">{auditLedger.length} findings · by severity</p>
        </div>
        <ul className="divide-y divide-border">
          {auditLedger.map((alert) => {
            const sc = severityConfig[alert.severity]
            const isActive = alert.id === activeId
            return (
              <li key={alert.id}>
                <button
                  onClick={() => setActiveId(alert.id)}
                  className={cn(
                    "flex w-full items-start gap-3 px-5 py-4 text-left transition-colors hover:bg-secondary/40",
                    isActive && "bg-secondary/40",
                  )}
                >
                  <span className={cn("mt-1.5 h-2 w-2 shrink-0 rounded-full", sc.dot)} />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-pretty">{alert.title}</p>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">{alert.property}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[10px] font-medium",
                          sc.cls,
                        )}
                      >
                        {sc.label}
                      </span>
                      <span className="text-[11px] font-medium tabular-nums text-foreground">
                        {formatCurrency(alert.impact)}
                      </span>
                      <span className="text-[11px] text-muted-foreground">{alert.time}</span>
                    </div>
                  </div>
                </button>
              </li>
            )
          })}
        </ul>
      </Card>

      {/* Right active panel */}
      <div className="space-y-6 lg:col-span-2">
        <Card className="gap-0 overflow-hidden rounded-xl border-border bg-card p-0">
          <div className="flex flex-col gap-3 border-b border-border bg-gradient-to-b from-primary/[0.07] to-transparent p-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
              <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", cfg.cls)}>
                <AlertTriangle className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-sm font-semibold tracking-tight text-pretty">{active.title}</h2>
                <p className="mt-0.5 text-xs font-medium text-primary">{active.property}</p>
              </div>
            </div>
            <div className="shrink-0 text-left sm:text-right">
              <p className="text-sm font-semibold tabular-nums">{formatCurrency(active.impact)}</p>
              <p className="text-[11px] text-muted-foreground">{active.confidence}% confidence</p>
            </div>
          </div>

          <div className="p-5">
            <p className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              Parsed Qualitative Insights
            </p>
            <ul className="space-y-2">
              {active.reviews.map((review, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-border bg-background/40 p-4"
                >
                  <Quote className="mt-0.5 h-4 w-4 shrink-0 text-primary/70" />
                  <p className="text-sm leading-relaxed text-pretty text-foreground/90">{review}</p>
                </li>
              ))}
            </ul>
          </div>
        </Card>

        <Card className="overflow-hidden rounded-xl border-border bg-card p-0">
          <ExecutionMethods />
        </Card>
      </div>
    </div>
  )
}
