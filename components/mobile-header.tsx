"use client"

import { useState } from "react"
import { Menu, Sparkles, ChevronRight } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { FocusSelect } from "@/components/focus-select"
import { cn } from "@/lib/utils"
import { primaryNav, secondaryNav } from "@/lib/nav"

export function MobileHeader({
  current,
  onNavigate,
}: {
  current: string
  onNavigate: (label: string) => void
}) {
  const [open, setOpen] = useState(false)

  function go(label: string) {
    onNavigate(label)
    setOpen(false)
  }

  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-background px-4 lg:hidden">
      <div className="flex items-center gap-2.5">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <Sparkles className="h-4 w-4" />
        </div>
        <span className="text-sm font-semibold tracking-tight">Lumen</span>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger
          aria-label="Open menu"
          className="flex h-9 w-9 items-center justify-center rounded-md border border-border bg-card text-foreground transition-colors hover:bg-secondary"
        >
          <Menu className="h-4.5 w-4.5" />
        </SheetTrigger>
        <SheetContent side="right" className="w-72 border-border bg-sidebar p-0">
          <SheetHeader className="border-b border-border px-5 py-4">
            <SheetTitle className="flex items-center gap-2.5 text-left">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="text-sm font-semibold tracking-tight">Lumen</span>
            </SheetTitle>
          </SheetHeader>

          <div className="px-4 py-4">
            <p className="px-2 pb-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Target Audit Focus
            </p>
            <FocusSelect className="w-full" />
          </div>

          <nav className="space-y-1 px-3 pb-4">
            <p className="px-3 pb-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Workspace
            </p>
            {primaryNav.map((item) => {
              const Icon = item.icon
              const active = current === item.label
              return (
                <button
                  key={item.label}
                  onClick={() => go(item.label)}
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
                  onClick={() => go(item.label)}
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
        </SheetContent>
      </Sheet>
    </header>
  )
}
