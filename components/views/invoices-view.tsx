"use client"

import { Gavel, Search, type LucideIcon } from "lucide-react"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { invoiceRows, formatCurrency, type InvoiceStatus, type InvoiceRow } from "@/lib/dashboard-data"

const statusConfig: Record<InvoiceStatus, { label: string; cls: string }> = {
  flagged: { label: "Flagged", cls: "bg-destructive/15 text-destructive" },
  review: { label: "Review", cls: "bg-primary/15 text-primary" },
  cleared: { label: "Cleared", cls: "bg-success/15 text-success" },
}

const actionConfig: Record<
  Exclude<InvoiceRow["action"], "none">,
  { label: string; icon: LucideIcon }
> = {
  dispute: { label: "Dispute Invoice", icon: Gavel },
  investigate: { label: "Authorize Audit", icon: Search },
}

function ActionButton({ action }: { action: InvoiceRow["action"] }) {
  if (action === "none") {
    return <span className="text-xs text-muted-foreground">No action</span>
  }
  const cfg = actionConfig[action]
  const Icon = cfg.icon
  return (
    <button className="inline-flex items-center gap-1.5 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium transition-colors hover:border-primary/40 hover:bg-secondary">
      <Icon className="h-3.5 w-3.5 text-primary" />
      {cfg.label}
    </button>
  )
}

export function InvoicesView() {
  const totalLeak = invoiceRows.reduce((s, r) => s + r.leak, 0)

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-lg font-semibold tracking-tight">Expense Auditor</h2>
        <p className="text-xs text-muted-foreground">
          Back-of-house transactions · {formatCurrency(totalLeak)} flagged across {invoiceRows.length} line items
        </p>
      </div>

      <Card className="gap-0 overflow-hidden rounded-xl border-border bg-card p-0">
        {/* Desktop table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-[11px] uppercase tracking-wide text-muted-foreground">
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Asset Location</th>
                <th className="px-5 py-3 font-medium">Vendor / Subscription</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium">Flagged Leak</th>
                <th className="px-5 py-3 text-right font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {invoiceRows.map((row) => {
                const sc = statusConfig[row.status]
                return (
                  <tr key={row.id} className="transition-colors hover:bg-secondary/40">
                    <td className="whitespace-nowrap px-5 py-4 text-muted-foreground">{row.date}</td>
                    <td className="px-5 py-4 font-medium">{row.location}</td>
                    <td className="px-5 py-4 text-foreground/90">{row.vendor}</td>
                    <td className="px-5 py-4">
                      <span className={cn("rounded-full px-2.5 py-1 text-[10px] font-medium", sc.cls)}>
                        {sc.label}
                      </span>
                    </td>
                    <td
                      className={cn(
                        "px-5 py-4 text-right font-semibold tabular-nums",
                        row.leak > 0 ? "text-destructive" : "text-muted-foreground",
                      )}
                    >
                      {row.leak > 0 ? formatCurrency(row.leak) : "—"}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <ActionButton action={row.action} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile stacked cards */}
        <ul className="divide-y divide-border md:hidden">
          {invoiceRows.map((row) => {
            const sc = statusConfig[row.status]
            return (
              <li key={row.id} className="space-y-3 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-pretty">{row.vendor}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">{row.location}</p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">{row.date}</p>
                  </div>
                  <span className={cn("shrink-0 rounded-full px-2.5 py-1 text-[10px] font-medium", sc.cls)}>
                    {sc.label}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "text-sm font-semibold tabular-nums",
                      row.leak > 0 ? "text-destructive" : "text-muted-foreground",
                    )}
                  >
                    {row.leak > 0 ? `${formatCurrency(row.leak)} leak` : "No leak"}
                  </span>
                  <ActionButton action={row.action} />
                </div>
              </li>
            )
          })}
        </ul>
      </Card>
    </section>
  )
}
