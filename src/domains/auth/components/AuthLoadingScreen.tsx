"use client"

import * as React from "react"
import { Fade } from "@/shared/components/motion"
import { Spinner } from "@/shared/components/ui/spinner"


interface AuthLoadingScreenProps {
  message?: string
}

export function AuthLoadingScreen({ message = "Authenticating..." }: AuthLoadingScreenProps) {
  const [isMounted, setIsMounted] = React.useState(false)

  React.useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMounted(true)
  }, [])

  if (!isMounted) return null

  return (
    <Fade>
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm">
        <Spinner size="lg" className="text-primary mb-4" />
        <p className="text-body-md font-medium text-muted-foreground animate-pulse">
          {message}
        </p>
      </div>
    </Fade>
  )
}
