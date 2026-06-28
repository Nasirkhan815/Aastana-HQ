import Link from "next/link"
import { Ban } from "lucide-react"

import { buttonVariants } from "@/shared/components/ui/button"
import { PageTransition } from "@/shared/components/motion"

export default function ForbiddenPage() {
  return (
    <div className="flex h-[100dvh] flex-col items-center justify-center bg-canvas px-4 text-center">
      <PageTransition>
        <div className="flex max-w-md flex-col items-center gap-4">
          <div className="rounded-full bg-warning/10 p-4">
            <Ban className="h-10 w-10 text-warning" />
          </div>
          <h1 className="text-h2 text-foreground">Access Denied</h1>
          <p className="text-body-md text-muted-foreground">
            You do not have the required permissions to view this resource. Contact your administrator if you believe this is an error.
          </p>
          <div className="mt-4 flex gap-4">
            <Link href="/" className={buttonVariants({ variant: "outline" })}>Return Home</Link>
          </div>
        </div>
      </PageTransition>
    </div>
  )
}
