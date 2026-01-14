import type { Metadata } from "next"
import { AdsSection } from "@/components/dashboard/ads-section"

export const metadata: Metadata = {
  title: "Ads Library | Salesman Chatbot",
  description: "Manage your advertisement library",
}

export default function AdsPage() {
  return <AdsSection />
}
