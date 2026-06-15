"use client"

import { Building2, BedDouble, Target, MapPin } from "lucide-react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { portfolioProperties } from "@/lib/dashboard-data"

function scoreTone(score: number) {
  if (score >= 8) return "bg-success/15 text-success"
  if (score >= 7) return "bg-primary/15 text-primary"
  return "bg-destructive/15 text-destructive"
}

function leakTone(pct: number) {
  if (pct >= 5) return "bg-destructive"
  if (pct >= 3) return "bg-primary"
  return "bg-success"
}

export function PropertiesView({ onNavigate }: { onNavigate: (label: string) => void }) {
  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold tracking-tight">Property Asset Directory</h2>
        <p className="text-xs text-muted-foreground">
          {portfolioProperties.length} active locations · ranked by leakage exposure
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {portfolioProperties.map((p) => {
          const UnitIcon = p.unitLabel === "beds" ? BedDouble : Building2
          return (
            <Card
              key={p.id}
              className="gap-0 rounded-xl border-border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold tracking-tight">{p.name}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    {p.location}
                  </p>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium tabular-nums",
                    scoreTone(p.otaScore),
                  )}
                >
                  {p.otaScore.toFixed(2)} / 10
                </span>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <UnitIcon className="h-3.5 w-3.5" />
                <span className="tabular-nums">{p.units}</span>
                <span className="capitalize">{p.unitLabel}</span>
                <span className="text-border">·</span>
                <span>{p.kind}</span>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-muted-foreground">Active leakage</span>
                  <span className="font-medium tabular-nums text-foreground">
                    ${p.leakPerUnit}/{p.unitLabel === "beds" ? "bed" : "room"}
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className={cn("h-full rounded-full", leakTone(p.leakPct))}
                    style={{ width: `${Math.min(p.leakPct * 12, 100)}%` }}
                  />
                </div>
              </div>

              <button
                onClick={() => onNavigate("AI Audit")}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-xs font-medium transition-colors hover:border-primary/40 hover:bg-secondary"
              >
                <Target className="h-3.5 w-3.5 text-primary" />
                Target Audit
              </button>
            </Card>
          )
        })}
      </div>
    </section>
  )
}
