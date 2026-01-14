import type { Metadata } from "next"
import { RegisterForm } from "@/components/auth/register-form"

export const metadata: Metadata = {
  title: "Register | Salesman Chatbot",
  description: "Create your Salesman Chatbot account",
}

export default function RegisterPage() {
  return <RegisterForm />
}
