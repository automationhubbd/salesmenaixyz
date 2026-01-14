import type { Metadata } from "next"
import { ResellerSection } from "@/components/dashboard/reseller-section"

export const metadata: Metadata = {
  title: "Reseller | Salesman Chatbot",
  description: "Manage your reseller network",
}

export default function ResellerPage() {
  return <ResellerSection />
}
