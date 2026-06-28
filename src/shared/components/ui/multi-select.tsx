import * as React from "react"
import { cn } from "@/shared/lib/utils"

export function MultiSelectPlaceholder({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-md border p-4 text-sm text-muted-foreground", className)}>
      [Multi-select API Placeholder]
    </div>
  )
}
