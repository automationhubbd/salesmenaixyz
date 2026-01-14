import type { Metadata } from "next"
import { createClient } from "@/lib/supabase/server"
import { ProfileSection } from "@/components/dashboard/profile-section"

export const metadata: Metadata = {
  title: "Profile | Salesman Chatbot",
  description: "Manage your profile",
}

export default async function ProfilePage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return <ProfileSection user={user!} />
}
