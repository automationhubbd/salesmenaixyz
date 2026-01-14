export const supabaseConfig = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL || "https://supabase.salesmanchatbot.online",
  anonKey:
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJzdXBhYmFzZSIsImlhdCI6MTc2ODAzNDE2MCwiZXhwIjo0OTIzNzA3NzYwLCJyb2xlIjoiYW5vbiJ9.G6_2PqYdpW20EA5nNbdIu8BynjivSe2ir2FqaNhYCqQ",
}
