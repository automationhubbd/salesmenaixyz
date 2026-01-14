import type { Metadata } from "next"
import { AdminSection } from "@/components/dashboard/admin-section"

export const metadata: Metadata = {
  title: "Admin Control | Salesman Chatbot",
  description: "Admin control panel",
  robots: "noindex, nofollow",
}

export default function AdminPage() {
  return <AdminSection />
}
