import Link from "next/link"
import { ShieldAlert } from "lucide-react"

import { buttonVariants } from "@/shared/components/ui/button"
import { PageTransition } from "@/shared/components/motion"

export default function UnauthorizedPage() {
  return (
    <div className="flex h-[100dvh] flex-col items-center justify-center bg-canvas px-4 text-center">
      <PageTransition>
        <div className="flex max-w-md flex-col items-center gap-4">
          <div className="rounded-full bg-error/10 p-4">
            <ShieldAlert className="h-10 w-10 text-error" />
          </div>
          <h1 className="text-h2 text-foreground">Unauthorized</h1>
          <p className="text-body-md text-muted-foreground">
            You must be signed in to access this page. Please log in to continue.
          </p>
          <div className="mt-4 flex gap-4">
            <Link href="/auth/login" className={buttonVariants()}>Sign In</Link>
          </div>
        </div>
      </PageTransition>
    </div>
  )
}
