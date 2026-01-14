"use client"

import type { User } from "@supabase/supabase-js"
import type { DemoUser } from "@/lib/demo-mode"
import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  LayoutDashboard,
  Link2,
  Database,
  Settings,
  Package,
  Megaphone,
  Users,
  CreditCard,
  UserIcon,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Shield,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { AnimatedLogo } from "@/components/animated-logo"
import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"
import { DEMO_MODE } from "@/lib/demo-mode"

interface DashboardSidebarProps {
  user: User | DemoUser
}

export function DashboardSidebar({ user }: DashboardSidebarProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const userId = user.id
  
  const sidebarLinks = [
    {
      title: "Main",
      links: [
        { href: `/${userId}/dashboard`, label: "Dashboard", icon: LayoutDashboard },
        { href: `/${userId}/dashboard/integration`, label: "Integration", icon: Link2 },
        { href: `/${userId}/dashboard/database`, label: "Database Connect", icon: Database },
        { href: `/${userId}/dashboard/control`, label: "Control Page", icon: Settings },
        { href: `/${userId}/dashboard/order-tracking`, label: "Order Tracking", icon: Package },
      ],
    },
    {
      title: "Business",
      links: [
        { href: `/${userId}/dashboard/products`, label: "Product Entry", icon: Package },
        { href: `/${userId}/dashboard/ads`, label: "Ads Library", icon: Megaphone },
        { href: `/${userId}/dashboard/reseller`, label: "Reseller", icon: Users },
      ],
    },
    {
      title: "Account",
      links: [
        { href: `/${userId}/dashboard/payment`, label: "Add Payment / Topup", icon: CreditCard },
      ],
    },
  ]

  const handleLogout = async () => {
    if (DEMO_MODE) {
      router.push("/")
      return
    }

    const supabase = createClient()
    await supabase.auth.signOut()
    router.push("/login")
    router.refresh()
  }

  const userEmail = user.email || "demo@example.com"
  const userName = (user as any).user_metadata?.full_name || "User"
  const userInitial = userName.charAt(0) || userEmail.charAt(0)?.toUpperCase() || "U"

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileOpen(false)} />}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-full bg-card border-r border-border transition-all duration-300",
          collapsed ? "w-20" : "w-72",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between h-16 px-4 border-b border-border">
            <Link href={`/${userId}/dashboard`}>
              <AnimatedLogo size={32} showText={!collapsed} />
            </Link>
            <Button variant="ghost" size="icon" className="hidden lg:flex" onClick={() => setCollapsed(!collapsed)}>
              {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4 space-y-6">
            {sidebarLinks.map((section) => (
              <div key={section.title}>
                {!collapsed && (
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                    {section.title}
                  </h3>
                )}
                <ul className="space-y-1">
                  {section.links.map((link) => {
                    const isActive = pathname === link.href
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className={cn(
                            "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200",
                            isActive
                              ? "bg-primary text-primary-foreground shadow-lg"
                              : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                            collapsed && "justify-center",
                          )}
                          onClick={() => setMobileOpen(false)}
                        >
                          <link.icon className="w-5 h-5 flex-shrink-0" />
                          {!collapsed && <span className="font-medium">{link.label}</span>}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </nav>

          {/* User Section */}
          <div className="p-4 border-t border-border">
            <div className={cn("flex items-center gap-3 mb-3", collapsed && "justify-center")}>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-semibold">
                {userInitial}
              </div>
              {!collapsed && (
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground truncate">{userName}</p>
                  <p className="text-xs text-muted-foreground truncate">{userEmail}</p>
                </div>
              )}
            </div>
            <Button
              variant="ghost"
              className={cn(
                "w-full justify-start text-muted-foreground hover:text-destructive hover:bg-destructive/10",
                collapsed && "justify-center",
              )}
              onClick={handleLogout}
            >
              <LogOut className="w-5 h-5" />
              {!collapsed && <span className="ml-3">Logout</span>}
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile Menu Button */}
      <button
        className="fixed bottom-6 left-6 z-50 lg:hidden w-12 h-12 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        <LayoutDashboard className="w-5 h-5" />
      </button>
    </>
  )
}
