// This allows previewing the dashboard without actual Supabase connection

export const DEMO_MODE =
  process.env.NEXT_PUBLIC_DEMO_MODE === "true" ||
  (typeof window !== "undefined" && window.location.hostname.includes("vusercontent.net"))

export const demoUser = {
  id: "demo-user-123",
  email: "demo@salesmanchatbot.com",
  user_metadata: {
    full_name: "Demo User",
  },
  app_metadata: {},
  aud: "authenticated",
  created_at: new Date().toISOString(),
}

export type DemoUser = typeof demoUser
