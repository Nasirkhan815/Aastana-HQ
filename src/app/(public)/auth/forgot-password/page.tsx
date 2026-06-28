"use client"

import * as React from "react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { ArrowLeft } from "lucide-react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/shared/components/ui/form"
import { Input } from "@/shared/components/ui/input"
import { Button, buttonVariants } from "@/shared/components/ui/button"
import { Stack } from "@/shared/components/layout"
import { forgotPasswordSchema, type ForgotPasswordInput } from "@/domains/auth/lib/validations"
import { forgotPasswordAction } from "@/domains/auth/server/actions"

export default function ForgotPasswordPage() {
  const [isPending, startTransition] = React.useTransition()
  const [isSubmitted, setIsSubmitted] = React.useState(false)

  const form = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  })

  function onSubmit(values: ForgotPasswordInput) {
    startTransition(async () => {
      const result = await forgotPasswordAction(values)
      
      if (result?.error) {
        toast.error(result.error)
      } else {
        setIsSubmitted(true)
        toast.success("Recovery link sent!")
      }
    })
  }

  if (isSubmitted) {
    return (
      <Card className="w-full text-center">
        <CardHeader>
          <CardTitle className="text-h3">Check your email</CardTitle>
          <CardDescription>
            We&apos;ve sent a password reset link to <span className="font-medium text-foreground">{form.getValues("email")}</span>.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link href="/auth/login" className={buttonVariants({ variant: "outline", className: "w-full" })}>Back to Login</Link>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-h3">Reset Password</CardTitle>
        <CardDescription>Enter your email and we&apos;ll send you a recovery link</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <Stack spacing="lg">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="name@example.com" type="email" disabled={isPending} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" isLoading={isPending}>
                Send Recovery Link
              </Button>
            </Stack>
          </form>
        </Form>
        <div className="mt-6 text-center">
          <Link href="/auth/login" className="text-body-sm text-muted-foreground hover:text-primary inline-flex items-center">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to login
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
