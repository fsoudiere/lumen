"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { MobileHeader } from "@/components/mobile-header"
import { Topbar } from "@/components/topbar"
import { OverviewView } from "@/components/views/overview-view"
import { PropertiesView } from "@/components/views/properties-view"
import { AuditView } from "@/components/views/audit-view"
import { RevenueView } from "@/components/views/revenue-view"
import { InvoicesView } from "@/components/views/invoices-view"
import { PlaceholderView } from "@/components/views/placeholder-view"

export default function Page() {
  const [current, setCurrent] = useState("Overview")

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar current={current} onNavigate={setCurrent} />
      <div className="flex min-w-0 flex-1 flex-col">
        <MobileHeader current={current} onNavigate={setCurrent} />
        <Topbar current={current} />
        <main className="flex-1 p-4 md:p-8">
          {current === "Overview" && <OverviewView />}
          {current === "Properties" && <PropertiesView onNavigate={setCurrent} />}
          {current === "AI Audit" && <AuditView />}
          {current === "Revenue" && <RevenueView />}
          {current === "Invoices" && <InvoicesView />}
          {(current === "Settings" || current === "Support") && (
            <PlaceholderView title={current} />
          )}
        </main>
      </div>
    </div>
  )
}
