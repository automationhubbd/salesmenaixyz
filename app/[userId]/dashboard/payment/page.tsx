import type { Metadata } from "next"
import { PaymentSection } from "@/components/dashboard/payment-section"

export const metadata: Metadata = {
  title: "Payment & Topup | Salesman Chatbot",
  description: "Manage your payments and balance",
}

export default function PaymentPage() {
  return <PaymentSection />
}
