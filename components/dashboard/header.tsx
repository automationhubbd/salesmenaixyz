"use client"

import type { User as SupabaseUser } from "@supabase/supabase-js"
import { useState, useEffect } from "react"
import type { DemoUser } from "@/lib/demo-mode"
import { User, Settings, LogOut, CreditCard, MessageCircle, Phone, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface DashboardHeaderProps {
  user: SupabaseUser | DemoUser
}

export function DashboardHeader({ user }: DashboardHeaderProps) {
  const router = useRouter()
  const userEmail = user.email || "demo@example.com"
  const userName = (user as any).user_metadata?.full_name || "User"
  const userInitial = userName.charAt(0) || userEmail.charAt(0)?.toUpperCase() || "U"
  const userId = user.id
  const [platform, setPlatform] = useState<string>("messenger")

  useEffect(() => {
    if (typeof window === "undefined") return
    const stored = localStorage.getItem("active_platform")
    if (stored === "messenger" || stored === "wpp" || stored === "instagram") {
      setPlatform(stored)
    } else {
      const metaPlatform = (user as any).user_metadata?.active_platform
      if (metaPlatform === "messenger" || metaPlatform === "wpp" || metaPlatform === "instagram") {
        setPlatform(metaPlatform)
        localStorage.setItem("active_platform", metaPlatform)
      }
    }
  }, [user])

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/login")
    router.refresh()
  }

  const handlePlatformChange = async (value: string) => {
    setPlatform(value)
    if (typeof window !== "undefined") {
      localStorage.setItem("active_platform", value)
    }
    const supabase = createClient()
    await supabase.auth.updateUser({
      data: {
        active_platform: value,
      },
    })
  }

  return (
    <header className="sticky top-0 z-30 bg-card/80 backdrop-blur-lg border-b border-border">
      <div className="px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Select value={platform} onValueChange={handlePlatformChange}>
            <SelectTrigger className="w-44 md:w-56 rounded-xl bg-secondary/50 border border-border h-9">
              <SelectValue placeholder="Select Platform" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="messenger">
                <span className="flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  Messenger
                </span>
              </SelectItem>
              <SelectItem value="wpp">
                <span className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  WhatsApp
                </span>
              </SelectItem>
              <SelectItem value="instagram">
                <span className="flex items-center gap-2">
                  <Instagram className="w-4 h-4" />
                  Instagram
                </span>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0 overflow-hidden group">
                <div className="w-full h-full rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold transition-transform group-hover:scale-105">
                  {userInitial}
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">{userName}</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    {userEmail}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href={`/${userId}/dashboard/profile`} className="cursor-pointer">
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`/${userId}/dashboard/payment`} className="cursor-pointer">
                  <CreditCard className="mr-2 h-4 w-4" />
                  <span>Billing</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`/${userId}/dashboard/settings`} className="cursor-pointer">
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="text-red-600 cursor-pointer">
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
