"use client"

import { useState } from "react"
import { Mail, Wrench, Plus, Star, MapPin } from "lucide-react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

const defaultEmail = `Hi Max,

An asset audit flags a critical drop in kitchen cleanliness and shower sanitation at Bee Hostel, now impacting guest conversion.

Please prioritize a deep clean of all dorm showers and kitchen stoves within 48 hours. I am authorizing up to €200 for supplies and any additional hours required.

Reply with before/after photos once complete.

Thanks,
Mara`

export function ExecutionMethods() {
  const [email, setEmail] = useState(defaultEmail)

  return (
    <div className="border-t border-border bg-background/40 p-5">
      <p className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        Choose Execution Method
      </p>
      <Tabs defaultValue="delegate" className="gap-4">
        <TabsList className="w-full justify-start rounded-lg bg-secondary/60 p-1">
          <TabsTrigger value="delegate" className="text-xs data-[state=active]:bg-card">
            Delegate to On-Site Manager
          </TabsTrigger>
          <TabsTrigger value="vendor" className="text-xs data-[state=active]:bg-card">
            Deploy Platform Vendor
          </TabsTrigger>
          <TabsTrigger value="custom" className="text-xs data-[state=active]:bg-card">
            Connect Custom Contractor
          </TabsTrigger>
        </TabsList>

        {/* Tab 1 — Delegate */}
        <TabsContent value="delegate" className="space-y-3">
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-medium text-muted-foreground">Directive to Max · On-Site Manager</p>
              <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-primary">
                Editable
              </span>
            </div>
            <Textarea
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              rows={9}
              className="resize-none rounded-lg border-border bg-background/60 text-sm leading-relaxed"
            />
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
            <Mail className="h-4 w-4" />
            Approve &amp; Send Directive
          </button>
        </TabsContent>

        {/* Tab 2 — Platform vendor */}
        <TabsContent value="vendor" className="space-y-3">
          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Wrench className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium">Limassol Elite Deep Clean Squad</p>
                  <span className="flex items-center gap-1 text-xs font-medium text-primary">
                    <Star className="h-3.5 w-3.5 fill-primary" />
                    4.9
                  </span>
                </div>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="h-3 w-3" />
                  Limassol, Cyprus · Avail. tomorrow AM
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  Verified platform vendor · Specializes in hostel & dorm sanitation. Insured up to €1M.
                </p>
              </div>
            </div>
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">
            <Wrench className="h-4 w-4" />
            Instant Book Platform Vendor — €150
          </button>
        </TabsContent>

        {/* Tab 3 — Custom contractor */}
        <TabsContent value="custom" className="space-y-3">
          <div className="grid grid-cols-1 gap-3 rounded-xl border border-border bg-card p-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="vendor-name" className="text-xs text-muted-foreground">
                Contractor name
              </Label>
              <Input
                id="vendor-name"
                placeholder="e.g. Coastal Facilities Co."
                className="rounded-lg border-border bg-background/60 text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="vendor-email" className="text-xs text-muted-foreground">
                Contact email
              </Label>
              <Input
                id="vendor-email"
                type="email"
                placeholder="ops@contractor.com"
                className="rounded-lg border-border bg-background/60 text-sm"
              />
            </div>
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="vendor-quote" className="text-xs text-muted-foreground">
                Quoted amount (€)
              </Label>
              <Input
                id="vendor-quote"
                type="number"
                placeholder="0.00"
                className="rounded-lg border-border bg-background/60 text-sm"
              />
            </div>
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-md border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary">
            <Plus className="h-4 w-4" />
            Add Custom Contractor
          </button>
        </TabsContent>
      </Tabs>
    </div>
  )
}
