"use client"

import { Sparkles, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { primaryNav, secondaryNav } from "@/lib/nav"

export function Sidebar({
  current,
  onNavigate,
}: {
  current: string
  onNavigate: (label: string) => void
}) {
  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-border bg-sidebar">
      <div className="flex h-16 items-center gap-2.5 border-b border-border px-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <Sparkles className="h-4 w-4" />
        </div>
        <div className="flex flex-col leading-none">
          <span className="text-sm font-semibold tracking-tight">Lumen</span>
          <span className="text-[11px] text-muted-foreground">Asset Intelligence</span>
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        <p className="px-3 pb-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          Workspace
        </p>
        {primaryNav.map((item) => {
          const Icon = item.icon
          const active = current === item.label
          return (
            <button
              key={item.label}
              onClick={() => onNavigate(item.label)}
              className={cn(
                "flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-sidebar-accent text-foreground"
                  : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4" />
              <span className="flex-1 text-left">{item.label}</span>
              {active && <ChevronRight className="h-3.5 w-3.5" />}
            </button>
          )
        })}

        <p className="px-3 pb-2 pt-6 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          Account
        </p>
        {secondaryNav.map((item) => {
          const Icon = item.icon
          const active = current === item.label
          return (
            <button
              key={item.label}
              onClick={() => onNavigate(item.label)}
              className={cn(
                "flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors",
                active
                  ? "bg-sidebar-accent text-foreground"
                  : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4" />
              <span className="flex-1 text-left">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="m-3 rounded-lg border border-border bg-card p-4">
        <p className="text-xs font-medium">Q4 Recovery Goal</p>
        <p className="mt-1 text-[11px] text-muted-foreground">
          You&apos;re 68% to your $1.2M target
        </p>
        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
          <div className="h-full w-[68%] rounded-full bg-primary" />
        </div>
      </div>
    </aside>
  )
}
