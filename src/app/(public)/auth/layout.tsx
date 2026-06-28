import * as React from "react"
import { PageTransition } from "@/shared/components/motion"

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-canvas p-4 sm:p-8">
      <div className="w-full max-w-[400px]">
        <PageTransition>
          {children}
        </PageTransition>
      </div>
    </div>
  )
}
