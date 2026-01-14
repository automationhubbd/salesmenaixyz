import type { Metadata } from "next"
import { ControlSection } from "@/components/dashboard/control-section"

export const metadata: Metadata = {
  title: "Control Page | Salesman Chatbot",
  description: "Manage your chatbot settings and controls",
}

export default function ControlPage() {
  return <ControlSection />
}
