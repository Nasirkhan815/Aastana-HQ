"use client" // Error boundaries must be Client Components

import * as React from "react"
import { AlertCircle } from "lucide-react"

import { Button } from "@/shared/components/ui/button"
import { PageTransition } from "@/shared/components/motion"

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  React.useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])

  return (
    <div className="flex h-[100dvh] flex-col items-center justify-center bg-canvas px-4 text-center">
      <PageTransition>
        <div className="flex max-w-md flex-col items-center gap-4">
          <div className="rounded-full bg-error/10 p-4">
            <AlertCircle className="h-10 w-10 text-error" />
          </div>
          <h1 className="text-h2 text-foreground">Something went wrong</h1>
          <p className="text-body-md text-muted-foreground">
            We encountered an unexpected error. Our team has been notified.
          </p>
          <div className="mt-4 flex gap-4">
            <Button onClick={() => reset()}>Try again</Button>
            <Button variant="outline" onClick={() => window.location.href = "/"}>
              Return Home
            </Button>
          </div>
        </div>
      </PageTransition>
    </div>
  )
}
