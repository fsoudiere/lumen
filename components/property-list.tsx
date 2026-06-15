import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { properties } from "@/lib/dashboard-data"

function healthColor(health: number) {
  if (health >= 80) return "bg-success"
  if (health >= 70) return "bg-primary"
  return "bg-destructive"
}

export function PropertyList() {
  return (
    <Card className="rounded-xl border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-semibold tracking-tight">Asset Health</h2>
          <p className="text-xs text-muted-foreground">Per-property leakage index</p>
        </div>
        <button className="text-xs font-medium text-primary hover:underline">View all</button>
      </div>

      <ul className="mt-4 space-y-1">
        {properties.map((p) => (
          <li
            key={p.name}
            className="flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-secondary/50"
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="truncate text-sm font-medium">{p.name}</p>
                <span className="text-[11px] text-muted-foreground">{p.location}</span>
              </div>
              <div className="mt-1.5 flex items-center gap-2">
                <div className="h-1.5 w-24 overflow-hidden rounded-full bg-secondary">
                  <div
                    className={cn("h-full rounded-full", healthColor(p.health))}
                    style={{ width: `${p.health}%` }}
                  />
                </div>
                <span className="text-[11px] text-muted-foreground">{p.rooms} rooms</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold tabular-nums">${p.revpar}</p>
              <p
                className={cn(
                  "text-[11px] tabular-nums",
                  p.leakage > 5 ? "text-destructive" : "text-muted-foreground",
                )}
              >
                {p.leakage}% leak
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  )
}
