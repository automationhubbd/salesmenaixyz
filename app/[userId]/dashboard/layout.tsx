import type React from "react"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { DashboardSidebar } from "@/components/dashboard/sidebar"
import { DashboardHeader } from "@/components/dashboard/header"
import { AdminShortcut } from "@/components/dashboard/admin-shortcut"
import { demoUser } from "@/lib/demo-mode"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  let user = null
  let isDemoMode = false

  try {
    const supabase = await createClient()
    const { data, error } = await supabase.auth.getUser()

    if (!error && data?.user) {
      user = data.user
    }
  } catch (error) {
    console.log("[v0] Supabase connection failed, using demo mode")
    isDemoMode = true
  }

  // If no user and not in demo mode, check if we should enable demo mode
  if (!user) {
    // Check if running in v0 preview (hostname check happens on server too via headers)
    const isV0Preview = process.env.VERCEL_ENV !== "production" || process.env.NEXT_PUBLIC_DEMO_MODE === "true"

    if (isV0Preview) {
      isDemoMode = true
      user = demoUser as any
    } else {
      redirect("/login")
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {isDemoMode && (
        <div className="fixed top-0 left-0 right-0 z-[100] bg-amber-500 text-amber-950 text-center py-1 text-sm font-medium">
          Demo Mode - Deploy করলে আসল Supabase কাজ করবে
        </div>
      )}
      <DashboardSidebar user={user} />
      <div className={`lg:pl-72 ${isDemoMode ? "pt-8" : ""}`}>
        <DashboardHeader user={user} />
        <main className="p-6">{children}</main>
      </div>
      <AdminShortcut />
    </div>
  )
}
