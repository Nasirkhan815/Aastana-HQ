import * as React from "react"
import { cn } from "@/shared/lib/utils"

export function TimelinePlaceholder({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-md border border-dashed p-8 text-center text-sm text-muted-foreground", className)}>
      [Timeline Component Placeholder]
    </div>
  )
}
