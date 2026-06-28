import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card"
import { buttonVariants } from "@/shared/components/ui/button"
import Link from "next/link"

export default function VerifyEmailPage() {
  return (
    <Card className="w-full text-center">
      <CardHeader>
        <CardTitle className="text-h3">Verify your email</CardTitle>
        <CardDescription>
          Check your inbox. We&apos;ve sent you a verification link to confirm your identity.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Link href="/auth/login" className={buttonVariants({ variant: "outline", className: "w-full" })}>Back to Login</Link>
      </CardContent>
    </Card>
  )
}
