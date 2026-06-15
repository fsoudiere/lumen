"use client"

import { Search, Bell, ChevronDown } from "lucide-react"
import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar"
import { FocusSelect } from "@/components/focus-select"
import { DataSourcesModal } from "@/components/data-sources-modal"
import { viewMeta } from "@/lib/nav"

export function Topbar({ current }: { current: string }) {
  const meta = viewMeta[current] ?? viewMeta.Overview

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/80 px-4 py-3 backdrop-blur-md md:px-8">
      <div className="flex flex-col gap-3 md:h-10 md:flex-row md:items-center">
        <div className="min-w-0">
          <h1 className="text-base font-semibold tracking-tight md:text-lg">{meta.title}</h1>
          <p className="hidden text-xs text-muted-foreground sm:block">{meta.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:ml-auto md:gap-3 md:overflow-visible md:pb-0">
          <div className="flex shrink-0 items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-sm text-muted-foreground">
            <Search className="h-4 w-4" />
            <input
              placeholder="Search assets, invoices…"
              className="w-32 bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none md:w-44"
            />
          </div>

          <button className="hidden shrink-0 items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-sm transition-colors hover:bg-secondary md:flex">
            Last 30 days
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>

          <FocusSelect className="hidden w-[210px] shrink-0 lg:flex" />

          <DataSourcesModal />

          <button className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border bg-card transition-colors hover:bg-secondary">
            <Bell className="h-4 w-4" />
            <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-primary" />
          </button>

          <div className="flex shrink-0 items-center gap-2 rounded-md border border-border bg-card px-1.5 py-1 pr-2">
            <Avatar className="h-7 w-7">
              <AvatarFallback className="bg-primary text-xs text-primary-foreground">MR</AvatarFallback>
            </Avatar>
            <div className="hidden leading-tight sm:block">
              <p className="text-xs font-medium">Mara Reyes</p>
              <p className="text-[10px] text-muted-foreground">Asset Director</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
