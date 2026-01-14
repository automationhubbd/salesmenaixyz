import type { Metadata } from "next"
import { DatabaseSection } from "@/components/dashboard/database-section"

export const metadata: Metadata = {
  title: "Database Connect | Salesman Chatbot",
  description: "Manage your database connections",
}

export default function DatabasePage() {
  return <DatabaseSection />
}
