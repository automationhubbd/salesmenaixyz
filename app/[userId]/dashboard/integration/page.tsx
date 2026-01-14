import type { Metadata } from "next"
import { IntegrationSection } from "@/components/dashboard/integration-section"

export const metadata: Metadata = {
  title: "Integration | Salesman Chatbot",
  description: "Connect your social media accounts",
}

export default function IntegrationPage() {
  return <IntegrationSection />
}
