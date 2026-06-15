export type Trend = "up" | "down"

export const leakageMetrics = [
  {
    id: "ota-commission",
    label: "OTA Commission Overpay",
    amount: 48230,
    delta: 12.4,
    trend: "up" as Trend,
    detail: "Across 14 properties",
    severity: "high" as const,
  },
  {
    id: "energy",
    label: "Energy & Utility Waste",
    amount: 21870,
    delta: 4.1,
    trend: "down" as Trend,
    detail: "HVAC idle in vacant blocks",
    severity: "medium" as const,
  },
  {
    id: "fnb",
    label: "F&B Inventory Shrink",
    amount: 16540,
    delta: 8.7,
    trend: "up" as Trend,
    detail: "Unreconciled POS variance",
    severity: "medium" as const,
  },
  {
    id: "maintenance",
    label: "Deferred Maintenance Risk",
    amount: 9320,
    delta: 2.2,
    trend: "down" as Trend,
    detail: "Asset depreciation flags",
    severity: "low" as const,
  },
]

export const monthlyLeakage = [
  { month: "Jan", recovered: 32, leakage: 78 },
  { month: "Feb", recovered: 41, leakage: 72 },
  { month: "Mar", recovered: 38, leakage: 81 },
  { month: "Apr", recovered: 52, leakage: 66 },
  { month: "May", recovered: 61, leakage: 59 },
  { month: "Jun", recovered: 74, leakage: 51 },
  { month: "Jul", recovered: 83, leakage: 44 },
  { month: "Aug", recovered: 79, leakage: 47 },
  { month: "Sep", recovered: 92, leakage: 38 },
  { month: "Oct", recovered: 101, leakage: 33 },
  { month: "Nov", recovered: 115, leakage: 29 },
  { month: "Dec", recovered: 128, leakage: 24 },
]

export const auditFindings = [
  {
    id: "featured",
    title: "Housekeeping Deficit & Micro-Sanitation Failure ($1,800 Est. Monthly Leak)",
    property: "Bee Hostel — Limassol, Cyprus",
    description:
      "19 reviews highlight greasy kitchen stoves and moldy dorm showers, driving down conversion by 8%.",
    impact: 1800,
    confidence: 94,
    status: "action" as const,
    time: "just now",
    featured: true,
  },
  {
    id: "f1",
    title: "Rate parity breach detected on Booking.com",
    property: "The Meridian, Lisbon",
    impact: 8400,
    confidence: 96,
    status: "action" as const,
    time: "2m ago",
  },
  {
    id: "f2",
    title: "Duplicate vendor invoice flagged — linen services",
    property: "Aster House, Copenhagen",
    impact: 3120,
    confidence: 91,
    status: "review" as const,
    time: "18m ago",
  },
  {
    id: "f3",
    title: "Underpriced suite inventory vs. demand forecast",
    property: "Harbor & Vine, Seattle",
    impact: 12750,
    confidence: 88,
    status: "action" as const,
    time: "1h ago",
  },
  {
    id: "f4",
    title: "Energy schedule misaligned with occupancy",
    property: "The Meridian, Lisbon",
    impact: 2240,
    confidence: 84,
    status: "resolved" as const,
    time: "3h ago",
  },
]

export const properties = [
  { name: "The Meridian", location: "Lisbon, PT", rooms: 214, revpar: 182, leakage: 4.2, health: 78 },
  { name: "Aster House", location: "Copenhagen, DK", rooms: 96, revpar: 241, leakage: 2.1, health: 91 },
  { name: "Harbor & Vine", location: "Seattle, US", rooms: 168, revpar: 159, leakage: 6.8, health: 64 },
  { name: "Casa Lumo", location: "Mexico City, MX", rooms: 132, revpar: 121, leakage: 3.4, health: 82 },
  { name: "The Wexford", location: "Dublin, IE", rooms: 188, revpar: 174, leakage: 5.1, health: 71 },
]

export type PropertyKind = "Hotel" | "Hostel" | "Apartments"

export type PortfolioProperty = {
  id: string
  name: string
  location: string
  kind: PropertyKind
  units: number
  unitLabel: "rooms" | "beds"
  otaScore: number
  leakPerUnit: number
  leakPct: number
}

export const portfolioProperties: PortfolioProperty[] = [
  { id: "meridian", name: "The Meridian", location: "Lisbon, PT", kind: "Hotel", units: 214, unitLabel: "rooms", otaScore: 8.4, leakPerUnit: 92, leakPct: 4.2 },
  { id: "bee", name: "Bee Hostel", location: "Limassol, CY", kind: "Hostel", units: 88, unitLabel: "beds", otaScore: 7.71, leakPerUnit: 182, leakPct: 6.9 },
  { id: "aster", name: "Aster House", location: "Copenhagen, DK", kind: "Hotel", units: 96, unitLabel: "rooms", otaScore: 9.1, leakPerUnit: 48, leakPct: 2.1 },
  { id: "harbor", name: "Harbor & Vine", location: "Seattle, US", kind: "Hotel", units: 168, unitLabel: "rooms", otaScore: 6.4, leakPerUnit: 164, leakPct: 6.8 },
  { id: "lumo", name: "Casa Lumo", location: "Mexico City, MX", kind: "Apartments", units: 132, unitLabel: "rooms", otaScore: 8.2, leakPerUnit: 71, leakPct: 3.4 },
  { id: "wexford", name: "The Wexford", location: "Dublin, IE", kind: "Hotel", units: 188, unitLabel: "rooms", otaScore: 7.1, leakPerUnit: 121, leakPct: 5.1 },
  { id: "nordic", name: "Nordic Pods", location: "Oslo, NO", kind: "Hostel", units: 120, unitLabel: "beds", otaScore: 8.6, leakPerUnit: 54, leakPct: 2.4 },
  { id: "verano", name: "Verano Suites", location: "Barcelona, ES", kind: "Apartments", units: 76, unitLabel: "rooms", otaScore: 8.9, leakPerUnit: 39, leakPct: 1.8 },
  { id: "thistle", name: "Thistle & Oak", location: "Edinburgh, UK", kind: "Hotel", units: 142, unitLabel: "rooms", otaScore: 7.4, leakPerUnit: 98, leakPct: 4.6 },
  { id: "canal", name: "Canal & Co.", location: "Amsterdam, NL", kind: "Apartments", units: 64, unitLabel: "rooms", otaScore: 8.0, leakPerUnit: 83, leakPct: 3.9 },
  { id: "olive", name: "Olive Grove Inn", location: "Athens, GR", kind: "Hotel", units: 110, unitLabel: "rooms", otaScore: 6.9, leakPerUnit: 142, leakPct: 5.8 },
  { id: "dune", name: "Dune & Drift", location: "Lisbon, PT", kind: "Hostel", units: 96, unitLabel: "beds", otaScore: 7.9, leakPerUnit: 67, leakPct: 3.1 },
  { id: "atlas", name: "Atlas Rooms", location: "Porto, PT", kind: "Apartments", units: 58, unitLabel: "rooms", otaScore: 8.3, leakPerUnit: 44, leakPct: 2.0 },
  { id: "luma", name: "Luma Garden", location: "Valencia, ES", kind: "Hotel", units: 134, unitLabel: "rooms", otaScore: 7.6, leakPerUnit: 109, leakPct: 4.9 },
]

export const revenueMetrics = [
  { id: "revpar", label: "RevPAR / RevPAB Lift", value: "+$18.40", subtext: "Blended across portfolio", tone: "success" as const, delta: "6.2%", trend: "up" as Trend },
  { id: "direct-mix", label: "Direct Booking Mix Ratio", value: "31.5%", subtext: "Target 40% · 8.5pt gap", tone: "warning" as const, delta: "2.4%", trend: "up" as Trend },
  { id: "ota-overpay", label: "Total OTA Commission Overpay", value: "$48,230", subtext: "Recoverable via direct shift", tone: "destructive" as const, delta: "12.4%", trend: "up" as Trend },
]

export const revenueChannelSeries = [
  { month: "Jan", direct: 38, ota: 96 },
  { month: "Feb", direct: 42, ota: 91 },
  { month: "Mar", direct: 47, ota: 99 },
  { month: "Apr", direct: 55, ota: 88 },
  { month: "May", direct: 61, ota: 84 },
  { month: "Jun", direct: 68, ota: 79 },
  { month: "Jul", direct: 74, ota: 81 },
  { month: "Aug", direct: 79, ota: 76 },
  { month: "Sep", direct: 86, ota: 72 },
  { month: "Oct", direct: 94, ota: 69 },
  { month: "Nov", direct: 102, ota: 64 },
  { month: "Dec", direct: 111, ota: 61 },
]

export const distributionAlerts = [
  {
    id: "d1",
    title: "Rate parity breach on Booking.com",
    detail: "The Meridian listed €14 below your direct rate, eroding direct-channel demand.",
    channel: "Booking.com",
    impact: 8400,
    severity: "high" as const,
  },
  {
    id: "d2",
    title: "Expedia commission tier misclassified",
    detail: "Harbor & Vine billed at 18% vs. negotiated 15% across 142 reservations.",
    channel: "Expedia",
    impact: 5120,
    severity: "high" as const,
  },
  {
    id: "d3",
    title: "Underpriced direct rate vs. demand forecast",
    detail: "Aster House suites priced 9% under forecast on high-demand weekends.",
    channel: "Direct",
    impact: 3260,
    severity: "medium" as const,
  },
]

export type InvoiceStatus = "flagged" | "review" | "cleared"

export type InvoiceRow = {
  id: string
  date: string
  location: string
  vendor: string
  status: InvoiceStatus
  leak: number
  action: "dispute" | "investigate" | "none"
}

export const invoiceRows: InvoiceRow[] = [
  { id: "inv-1", date: "Dec 11, 2025", location: "Aster House, Copenhagen", vendor: "NordicLinen Co. — Linen Service", status: "flagged", leak: 3120, action: "dispute" },
  { id: "inv-2", date: "Dec 09, 2025", location: "Harbor & Vine, Seattle", vendor: "PugetPower — Electricity", status: "flagged", leak: 2240, action: "investigate" },
  { id: "inv-3", date: "Dec 08, 2025", location: "The Meridian, Lisbon", vendor: "AquaPura — Water & Waste", status: "review", leak: 880, action: "investigate" },
  { id: "inv-4", date: "Dec 06, 2025", location: "Bee Hostel, Limassol", vendor: "CleanCrew Ltd — Housekeeping", status: "flagged", leak: 1800, action: "dispute" },
  { id: "inv-5", date: "Dec 05, 2025", location: "Casa Lumo, Mexico City", vendor: "StreamPro — SaaS Subscription", status: "review", leak: 420, action: "investigate" },
  { id: "inv-6", date: "Dec 03, 2025", location: "The Wexford, Dublin", vendor: "GreenGas — Heating", status: "cleared", leak: 0, action: "none" },
  { id: "inv-7", date: "Dec 02, 2025", location: "Olive Grove Inn, Athens", vendor: "FreshFoods — F&B Supply", status: "flagged", leak: 1540, action: "dispute" },
  { id: "inv-8", date: "Nov 29, 2025", location: "Thistle & Oak, Edinburgh", vendor: "SafeGuard — Security Monitoring", status: "cleared", leak: 0, action: "none" },
]

export type AuditSeverity = "high" | "medium" | "low"

export type AuditAlert = {
  id: string
  title: string
  property: string
  severity: AuditSeverity
  impact: number
  confidence: number
  time: string
  reviews: string[]
}

export const auditLedger: AuditAlert[] = [
  {
    id: "a1",
    title: "Housekeeping Deficit & Micro-Sanitation Failure",
    property: "Bee Hostel — Limassol, CY",
    severity: "high",
    impact: 1800,
    confidence: 94,
    time: "just now",
    reviews: [
      "“The kitchen stove was caked in grease, clearly not cleaned in weeks.”",
      "“Shower in dorm 4 had visible mold along the grout — gross.”",
      "“Photos online looked spotless, reality was far dirtier.”",
    ],
  },
  {
    id: "a2",
    title: "Listing Photo Catfishing — Outdated Media",
    property: "Harbor & Vine — Seattle, US",
    severity: "high",
    impact: 4200,
    confidence: 89,
    time: "22m ago",
    reviews: [
      "“Room looked nothing like the pictures, furniture was older.”",
      "“The ‘sea view’ was a parking lot. Misleading.”",
    ],
  },
  {
    id: "a3",
    title: "Rate Parity Breach on Booking.com",
    property: "The Meridian — Lisbon, PT",
    severity: "medium",
    impact: 8400,
    confidence: 96,
    time: "1h ago",
    reviews: [
      "“Found it cheaper on Booking than your own website.”",
    ],
  },
  {
    id: "a4",
    title: "Energy Schedule Misaligned with Occupancy",
    property: "Harbor & Vine — Seattle, US",
    severity: "medium",
    impact: 2240,
    confidence: 84,
    time: "3h ago",
    reviews: [
      "“AC was blasting in empty hallways all night.”",
    ],
  },
  {
    id: "a5",
    title: "Minibar Reconciliation Variance",
    property: "Aster House — Copenhagen, DK",
    severity: "low",
    impact: 640,
    confidence: 79,
    time: "5h ago",
    reviews: [
      "“Charged for items I never used, took ages to reverse.”",
    ],
  },
]

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value)
}
