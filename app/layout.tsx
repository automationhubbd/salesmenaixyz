import type React from "react"
import type { Metadata } from "next"
import { Inter, Poppins } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
})

export const metadata: Metadata = {
  title: "Salesman Chatbot | AI-Powered Sales Automation for WhatsApp, Messenger & Instagram",
  description:
    "Automate your business sales with our intelligent chatbot solution. Handle customer messages, take orders, and boost conversions on WhatsApp, Messenger, and Instagram.",
  keywords: [
    "chatbot",
    "sales automation",
    "whatsapp bot",
    "messenger bot",
    "instagram bot",
    "ai chatbot",
    "business automation",
    "bangladesh",
  ],
  authors: [{ name: "Service Hub BD" }],
  creator: "Service Hub BD",
  publisher: "Service Hub BD",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.salesmanchatbot.online",
    siteName: "Salesman Chatbot",
    title: "Salesman Chatbot | AI-Powered Sales Automation",
    description: "Automate your business sales with our intelligent chatbot solution.",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Salesman Chatbot Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Salesman Chatbot | AI-Powered Sales Automation",
    description: "Automate your business sales with our intelligent chatbot solution.",
    images: ["/logo.png"],
  },
  icons: {
    icon: [{ url: "/logo.png", type: "image/png" }],
    apple: "/logo.png",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
