"use client"

import { useState } from "react"
import { Plus, UploadCloud, Image as ImageIcon, Landmark, type LucideIcon } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

type DropZone = {
  id: string
  label: string
  hint: string
  icon: LucideIcon
}

const zones: DropZone[] = [
  { id: "csv", label: "Upload Booking CSV", hint: "Drag a reservations export or click to browse · .csv", icon: UploadCloud },
  { id: "media", label: "Sync Property Media", hint: "Room photos & floor plans for visual audits · .jpg .png", icon: ImageIcon },
  { id: "bank", label: "Connect Bank Feed", hint: "Securely link statements for reconciliation · OFX", icon: Landmark },
]

export function DataSourcesModal() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <Dialog>
      <DialogTrigger
        aria-label="Add data source"
        className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"
      >
        <Plus className="h-4 w-4" />
      </DialogTrigger>
      <DialogContent className="rounded-xl border-border bg-card sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-base font-semibold tracking-tight">Connect data sources</DialogTitle>
          <DialogDescription className="text-xs text-muted-foreground">
            Feed the audit engine with fresh signals. Files stay encrypted in your workspace.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-2 space-y-3">
          {zones.map((zone) => {
            const Icon = zone.icon
            return (
              <label
                key={zone.id}
                onDragOver={(e) => {
                  e.preventDefault()
                  setActive(zone.id)
                }}
                onDragLeave={() => setActive(null)}
                onDrop={(e) => {
                  e.preventDefault()
                  setActive(null)
                }}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-border bg-background/40 px-4 py-4 transition-colors hover:border-primary/50 hover:bg-secondary/40",
                  active === zone.id && "border-primary bg-primary/[0.06]",
                )}
              >
                <input type="file" className="sr-only" />
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium">{zone.label}</p>
                  <p className="truncate text-xs text-muted-foreground">{zone.hint}</p>
                </div>
              </label>
            )
          })}
        </div>
      </DialogContent>
    </Dialog>
  )
}
