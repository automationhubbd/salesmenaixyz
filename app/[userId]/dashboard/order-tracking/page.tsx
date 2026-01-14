"use client"

import { OrderTrackingSection } from "@/components/dashboard/order-tracking-section"

export default function OrderTrackingPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-[var(--font-heading)] font-bold">Order Tracking</h1>
        <p className="text-muted-foreground mt-2">Track your orders and shipments.</p>
      </div>
      <OrderTrackingSection />
    </div>
  )
}
