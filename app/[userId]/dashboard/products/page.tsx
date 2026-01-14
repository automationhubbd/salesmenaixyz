import type { Metadata } from "next"
import { ProductsSection } from "@/components/dashboard/products-section"

export const metadata: Metadata = {
  title: "Product Entry | Salesman Chatbot",
  description: "Manage your products",
}

export default function ProductsPage() {
  return <ProductsSection />
}
