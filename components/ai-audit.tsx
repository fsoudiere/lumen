"use client"

import { useState } from "react"
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Eye,
  ArrowRight,
  ChevronDown,
} from "lucide-react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { auditFindings, formatCurrency } from "@/lib/dashboard-data"
import { ExecutionMethods } from "@/components/execution-methods"

const statusConfig = {
  action: { label: "Action needed", icon: AlertTriangle, cls: "text-destructive bg-destructive/15" },
  review: { label: "Review", icon: Eye, cls: "text-primary bg-primary/15" },
  resolved: { label: "Resolved", icon: CheckCircle2, cls: "text-success bg-success/15" },
} as const

export function AiAudit() {
  const [running, setRunning] = useState(false)
  const [expanded, setExpanded] = useState<string | null>("featured")
  const recoverable = auditFindings
    .filter((f) => f.status !== "resolved")
    .reduce((s, f) => s + f.impact, 0)

  return (
    <Card className="overflow-hidden rounded-xl border-border bg-card p-0">
      <div className="flex flex-col gap-4 border-b border-border bg-gradient-to-b from-primary/[0.07] to-transparent p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <Sparkles className="h-4.5 w-4.5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-semibold tracking-tight">AI Audit Engine</h2>
              <span className="flex items-center gap-1 rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-medium text-success">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
                Live
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              {formatCurrency(recoverable)} recoverable across open findings
            </p>
          </div>
        </div>
        <button
          onClick={() => {
            setRunning(true)
            setTimeout(() => setRunning(false), 1800)
          }}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
          disabled={running}
        >
          <Sparkles className={cn("h-4 w-4", running && "animate-spin")} />
          {running ? "Auditing…" : "Run new audit"}
        </button>
      </div>

      <ul className="divide-y divide-border">
        {auditFindings.map((finding) => {
          const cfg = statusConfig[finding.status]
          const StatusIcon = cfg.icon
          const isFeatured = "featured" in finding && finding.featured
          const isOpen = expanded === finding.id

          if (isFeatured) {
            return (
              <li key={finding.id}>
                <button
                  onClick={() => setExpanded(isOpen ? null : finding.id)}
                  className={cn(
                    "flex w-full items-start gap-4 px-5 py-4 text-left transition-colors hover:bg-secondary/40",
                    isOpen && "bg-secondary/30",
                  )}
                >
                  <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", cfg.cls)}>
                    <StatusIcon className="h-4 w-4" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-pretty">
                      <span aria-hidden="true">⚠️ </span>
                      {finding.title}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-primary">{finding.property}</p>
                    <p className="mt-1 text-xs text-muted-foreground text-pretty">
                      {"description" in finding ? finding.description : null}
                    </p>
                  </div>

                  <div className="hidden shrink-0 text-right sm:block">
                    <p className="text-sm font-semibold tabular-nums">{formatCurrency(finding.impact)}</p>
                    <p className="text-[11px] text-muted-foreground">{finding.confidence}% confidence</p>
                  </div>

                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-muted-foreground transition-transform",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>

                {isOpen && <ExecutionMethods />}
              </li>
            )
          }

          return (
            <li
              key={finding.id}
              className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-secondary/40"
            >
              <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", cfg.cls)}>
                <StatusIcon className="h-4 w-4" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{finding.title}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {finding.property} · {finding.time}
                </p>
              </div>

              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold tabular-nums">{formatCurrency(finding.impact)}</p>
                <p className="text-[11px] text-muted-foreground">{finding.confidence}% confidence</p>
              </div>

              <span
                className={cn(
                  "hidden shrink-0 rounded-full px-2.5 py-1 text-[10px] font-medium md:inline-block",
                  cfg.cls,
                )}
              >
                {cfg.label}
              </span>

              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
