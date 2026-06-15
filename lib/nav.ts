import {
  LayoutDashboard,
  Building2,
  Sparkles,
  Receipt,
  Gauge,
  Settings,
  LifeBuoy,
  type LucideIcon,
} from "lucide-react"

export type NavItem = {
  label: string
  icon: LucideIcon
}

export const primaryNav: NavItem[] = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Properties", icon: Building2 },
  { label: "AI Audit", icon: Sparkles },
  { label: "Revenue", icon: Gauge },
  { label: "Invoices", icon: Receipt },
]

export const secondaryNav: NavItem[] = [
  { label: "Settings", icon: Settings },
  { label: "Support", icon: LifeBuoy },
]

export const viewMeta: Record<string, { title: string; subtitle: string }> = {
  Overview: { title: "Portfolio Overview", subtitle: "14 properties · Updated live" },
  Properties: { title: "Property Assets", subtitle: "14 active locations" },
  "AI Audit": { title: "AI Audit Engine", subtitle: "Deep-dive findings workspace" },
  Revenue: { title: "Yield Optimizer", subtitle: "Top-line income recovery" },
  Invoices: { title: "Expense Auditor", subtitle: "Back-of-house transaction analysis" },
  Settings: { title: "Settings", subtitle: "Workspace configuration" },
  Support: { title: "Support", subtitle: "Help & resources" },
}
