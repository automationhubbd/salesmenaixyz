import type { Metadata } from "next"
import { LoginForm } from "@/components/auth/login-form"

export const metadata: Metadata = {
  title: "Login | Salesman Chatbot",
  description: "Login to your Salesman Chatbot account",
}

export default function LoginPage() {
  return <LoginForm />
}
