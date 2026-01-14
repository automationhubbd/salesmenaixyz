"use client"

import { useEffect, useState } from "react"
import { Search, Package, Truck, CheckCircle, Clock, Loader2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { createClient } from "@/lib/supabase/client"
import { toast } from "@/components/ui/use-toast"

interface TrackingUpdate {
  status: string
  date: string | null
  completed: boolean
}

interface Order {
  id: number
  order_number: string
  status: string
  product_name: string
  tracking_updates: TrackingUpdate[]
  estimated_delivery?: string
}

export function OrderTrackingSection() {
  const [orderId, setOrderId] = useState("")
  const [trackingResult, setTrackingResult] = useState<Order | null>(null)
  const [loading, setLoading] = useState(false)
  const [platform, setPlatform] = useState<"messenger" | "wpp" | "instagram">("messenger")

  useEffect(() => {
    if (typeof window === "undefined") return
    const stored = localStorage.getItem("active_platform")
    if (stored === "messenger" || stored === "wpp" || stored === "instagram") {
      setPlatform(stored)
    }
  }, [])

  const handleTrack = async () => {
    if (!orderId) return
    setLoading(true)
    const supabase = createClient()
    
    try {
      const tableName =
        platform === "messenger"
          ? "fb_orders"
          : platform === "wpp"
          ? "wp_orders"
          : "orders"

      const { data, error } = await supabase
        .from(tableName)
        .select('*')
        .eq('order_number', orderId)
        .single()

      if (error) {
        setTrackingResult(null)
        toast({ 
          title: "Order not found", 
          description: "Could not find an order with this ID", 
          variant: "destructive" 
        })
      } else {
        setTrackingResult(data)
      }
    } catch (error) {
      console.error(error)
      toast({ 
        title: "Error", 
        description: "An error occurred while tracking the order", 
        variant: "destructive" 
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Search Section */}
      <Card className="glass-card border-none">
        <CardHeader>
          <CardTitle>Track Your Order</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Enter Order ID (e.g., ORD-123)"
                className="pl-10"
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleTrack()}
              />
            </div>
            <Button onClick={handleTrack} disabled={loading}>
              {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Track Order
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Result Section */}
      {trackingResult && (
        <Card className="glass-card border-none">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Order #{trackingResult.order_number}</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">{trackingResult.product_name}</p>
              </div>
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                {trackingResult.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {trackingResult.estimated_delivery && (
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <Truck className="w-4 h-4" />
                  <span>Estimated Delivery: <span className="text-foreground font-medium">{trackingResult.estimated_delivery}</span></span>
                </div>
              )}

              {/* Timeline */}
              <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
                {trackingResult.tracking_updates?.map((item, index) => (
                  <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border border-border shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 ${
                      item.completed ? "bg-primary text-primary-foreground border-primary" : "bg-background text-muted-foreground"
                    }`}>
                      {item.completed ? <CheckCircle className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                    </div>
                    
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-border bg-card/50 backdrop-blur-sm">
                      <div className="flex items-center justify-between space-x-2 mb-1">
                        <div className="font-bold text-foreground">{item.status}</div>
                        <time className="font-caveat font-medium text-sm text-muted-foreground">{item.date || "Pending"}</time>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
