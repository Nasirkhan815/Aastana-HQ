import * as React from "react"
import { Spinner } from "@/shared/components/ui/spinner"
import { Fade } from "@/shared/components/motion"

export function SessionLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-canvas">
      <Fade>
        <div className="flex flex-col items-center gap-4">
          <Spinner size="lg" className="text-muted-foreground" />
          <p className="text-body-sm text-muted-foreground">Restoring session...</p>
        </div>
      </Fade>
    </div>
  )
}
