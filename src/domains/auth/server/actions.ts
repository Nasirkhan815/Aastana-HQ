"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { createClient } from "@/shared/lib/supabase/server"
import { 
  loginSchema, 
  forgotPasswordSchema, 
  resetPasswordSchema,
  type LoginInput,
  type ForgotPasswordInput,
  type ResetPasswordInput
} from "../lib/validations"

// Lightweight audit logger
async function logAuthEvent(action: string, userId: string | null, details: object = {}) {
  const supabase = await createClient()
  await supabase.from("audit_logs").insert({
    action,
    user_id: userId,
    details,
  })
}

export async function loginAction(data: LoginInput, redirectTo?: string) {
  const parsed = loginSchema.safeParse(data)
  
  if (!parsed.success) {
    return { error: "Invalid form data" }
  }

  const supabase = await createClient()
  
  const { data: authData, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  })

  if (error) {
    // Hide internal supabase errors, provide generic message
    return { error: "Invalid email or password." }
  }

  // Log successful login
  if (authData.user) {
    await logAuthEvent("login", authData.user.id)
  }

  revalidatePath("/", "layout")
  
  if (redirectTo && redirectTo.startsWith("/")) {
    redirect(redirectTo)
  }
  
  redirect("/admin")
}

export async function logoutAction() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (user) {
    await logAuthEvent("logout", user.id)
  }

  await supabase.auth.signOut()
  
  revalidatePath("/", "layout")
  redirect("/auth/login")
}

export async function forgotPasswordAction(data: ForgotPasswordInput) {
  const parsed = forgotPasswordSchema.safeParse(data)
  
  if (!parsed.success) {
    return { error: "Invalid email" }
  }

  const supabase = await createClient()
  
  // Use the origin from headers or env variable to build the redirect URL
  const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/auth/reset-password`
  
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: resetUrl,
  })

  if (error) {
    return { error: "Failed to send recovery email. Please try again later." }
  }

  await logAuthEvent("forgot_password_requested", null, { email: parsed.data.email })
  
  return { success: true }
}

export async function resetPasswordAction(data: ResetPasswordInput) {
  const parsed = resetPasswordSchema.safeParse(data)
  
  if (!parsed.success) {
    return { error: "Invalid password" }
  }

  const supabase = await createClient()
  
  const { data: authData, error } = await supabase.auth.updateUser({
    password: parsed.data.password,
  })

  if (error) {
    return { error: "Failed to reset password. The link may have expired." }
  }

  if (authData.user) {
    await logAuthEvent("password_reset", authData.user.id)
  }

  revalidatePath("/", "layout")
  redirect("/admin")
}
