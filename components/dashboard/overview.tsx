"use client"

import { useEffect, useState } from "react"
import type { User, RealtimePostgresChangesPayload } from "@supabase/supabase-js"
import { MessageCircle, TrendingUp, Users, ShoppingCart, ArrowUpRight, ArrowDownRight, Wallet } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { createClient } from "@/lib/supabase/client"

interface DashboardOverviewProps {
  user: User
}

const initialStats = [
  {
    title: "Total Messages",
    value: "12,456",
    change: "+12.5%",
    trend: "up",
    icon: MessageCircle,
  },
  {
    title: "Active Conversations",
    value: "234",
    change: "+8.2%",
    trend: "up",
    icon: Users,
  },
  {
    title: "Available Balance",
    value: "Loading...",
    change: "+0.0%",
    trend: "up",
    icon: Wallet,
  },
  {
    title: "Conversion Rate",
    value: "24.5%",
    change: "+4.1%",
    trend: "up",
    icon: TrendingUp,
  },
]

const recentActivities = [
  {
    id: 1,
    type: "order",
    message: "New order #1234 received from WhatsApp",
    time: "2 min ago",
  },
  {
    id: 2,
    type: "message",
    message: "Customer inquiry about product pricing",
    time: "5 min ago",
  },
  {
    id: 3,
    type: "order",
    message: "Order #1233 confirmed and shipped",
    time: "12 min ago",
  },
  {
    id: 4,
    type: "message",
    message: "New conversation started on Instagram",
    time: "18 min ago",
  },
  {
    id: 5,
    type: "order",
    message: "Payment received for order #1232",
    time: "25 min ago",
  },
]

export function DashboardOverview({ user }: DashboardOverviewProps) {
  const [stats, setStats] = useState(initialStats)
  const supabase = createClient()

  useEffect(() => {
    async function fetchBalance() {
      if (!user?.email) return

      try {
        const { data, error } = await supabase
          .from('available_balance')
          .select('balance')
          .or(`gmail.eq.${user.email},uid.eq.${user.id}`)
          .single()

        if (data) {
          setStats(prevStats => prevStats.map(stat => 
            stat.title === "Available Balance" 
              ? { ...stat, value: `৳${data.balance?.toLocaleString() || '0'}` } 
              : stat
          ))
        } else {
             // If no balance record found, show 0
             setStats(prevStats => prevStats.map(stat => 
                stat.title === "Available Balance" 
                  ? { ...stat, value: `৳0` } 
                  : stat
              ))
        }
      } catch (error) {
        console.error("Error fetching balance:", error)
      }
    }

    fetchBalance()
    
    // Set up realtime subscription
    const channel = supabase
      .channel('balance_changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'available_balance',
          filter: `gmail=eq.${user.email}`,
        },
        (payload: RealtimePostgresChangesPayload<any>) => {
          if (payload.new && 'balance' in payload.new) {
             const newBalance = (payload.new as any).balance
             setStats(prevStats => prevStats.map(stat => 
                stat.title === "Available Balance" 
                  ? { ...stat, value: `৳${newBalance?.toLocaleString() || '0'}` } 
                  : stat
              ))
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [user, supabase])

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl md:text-3xl font-[var(--font-heading)] font-bold text-foreground">
          Welcome back, {user.user_metadata?.full_name?.split(" ")[0] || "User"}!
        </h1>
        <p className="text-muted-foreground mt-1">Here's what's happening with your business today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="glass-card border-none">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stat.value}</div>
              <div
                className={`flex items-center gap-1 text-sm mt-1 ${
                  stat.trend === "up" ? "text-green-500" : "text-red-500"
                }`}
              >
                {stat.trend === "up" ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                <span className={stat.trend === "up" ? "text-green-500" : "text-red-500"}>{stat.change}</span>
                <span className="text-muted-foreground">vs last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity */}
      <Card className="glass-card border-none">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-foreground">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    activity.type === "order" ? "bg-green-500/20 text-green-500" : "bg-primary/20 text-primary"
                  }`}
                >
                  {activity.type === "order" ? (
                    <ShoppingCart className="w-5 h-5" />
                  ) : (
                    <MessageCircle className="w-5 h-5" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{activity.message}</p>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
