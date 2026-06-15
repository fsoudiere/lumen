import { Card } from "@/components/ui/card"
import { Construction } from "lucide-react"

export function PlaceholderView({ title }: { title: string }) {
  return (
    <Card className="flex flex-col items-center justify-center gap-3 rounded-xl border-border border-dashed bg-card px-6 py-20 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
        <Construction className="h-6 w-6" />
      </div>
      <div>
        <h2 className="text-sm font-semibold tracking-tight">{title}</h2>
        <p className="mt-1 max-w-xs text-xs text-muted-foreground">
          This workspace is being provisioned. Configuration tools for {title.toLowerCase()} land here next.
        </p>
      </div>
    </Card>
  )
}
