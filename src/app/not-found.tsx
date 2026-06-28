import Link from "next/link"
import { FileQuestion } from "lucide-react"

import { buttonVariants } from "@/shared/components/ui/button"
import { PageTransition } from "@/shared/components/motion"

export default function NotFoundPage() {
  return (
    <div className="flex h-[100dvh] flex-col items-center justify-center bg-canvas px-4 text-center">
      <PageTransition>
        <div className="flex max-w-md flex-col items-center gap-4">
          <div className="rounded-full bg-muted p-4">
            <FileQuestion className="h-10 w-10 text-muted-foreground" />
          </div>
          <h1 className="text-h2 text-foreground">Page Not Found</h1>
          <p className="text-body-md text-muted-foreground">
            We couldn&apos;t find the page you&apos;re looking for. It might have been moved or deleted.
          </p>
          <div className="mt-4 flex gap-4">
            <Link href="/" className={buttonVariants()}>Return Home</Link>
          </div>
        </div>
      </PageTransition>
    </div>
  )
}
