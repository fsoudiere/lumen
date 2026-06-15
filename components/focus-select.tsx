"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

export function FocusSelect({ className }: { className?: string }) {
  return (
    <Select
      defaultValue="margin"
      items={{
        margin: "Net Margin Optimization",
        liability: "Physical Asset Protection & Liability",
        ota: "OTA Independence",
      }}
    >
      <SelectTrigger
        size="default"
        className={cn(
          "h-9 rounded-md border-border bg-card text-sm transition-colors hover:bg-secondary",
          className,
        )}
      >
        <SelectValue placeholder="Target Audit Focus" />
      </SelectTrigger>
      <SelectContent className="rounded-md border-border bg-popover">
        <SelectItem value="margin">Net Margin Optimization</SelectItem>
        <SelectItem value="liability">Physical Asset Protection &amp; Liability</SelectItem>
        <SelectItem value="ota">OTA Independence</SelectItem>
      </SelectContent>
    </Select>
  )
}
