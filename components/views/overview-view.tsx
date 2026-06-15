import { PortfolioSummary } from "@/components/portfolio-summary"
import { LeakageCards } from "@/components/leakage-cards"
import { LeakageChart } from "@/components/leakage-chart"
import { AiAudit } from "@/components/ai-audit"
import { PropertyList } from "@/components/property-list"

export function OverviewView() {
  return (
    <div className="space-y-8">
      <PortfolioSummary />

      <LeakageCards />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <LeakageChart />
        </div>
        <div>
          <PropertyList />
        </div>
      </div>

      <AiAudit />
    </div>
  )
}
