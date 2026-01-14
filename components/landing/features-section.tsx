"use client"

import { MessageCircle, Zap, BarChart3, Shield, Clock, Globe, Users, Settings } from "lucide-react"

const features = [
  {
    icon: MessageCircle,
    title: "Multi-Platform Support",
    description: "Connect with customers on WhatsApp, Facebook Messenger, and Instagram DM from a single dashboard.",
  },
  {
    icon: Zap,
    title: "Instant Responses",
    description: "AI-powered responses that handle customer queries instantly, 24 hours a day, 7 days a week.",
  },
  {
    icon: BarChart3,
    title: "Sales Analytics",
    description: "Track conversions, customer interactions, and revenue with detailed analytics and insights.",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Enterprise-grade security with encrypted data storage and 99.9% uptime guarantee.",
  },
  {
    icon: Clock,
    title: "Order Management",
    description: "Automated order taking, confirmation, and tracking. Never miss a sale again.",
  },
  {
    icon: Globe,
    title: "Multilingual Support",
    description: "Communicate with customers in Bengali, English, and other languages automatically.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Add team members, assign roles, and manage permissions for seamless collaboration.",
  },
  {
    icon: Settings,
    title: "Easy Integration",
    description: "Simple setup process with no coding required. Get started in minutes, not days.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Powerful Features</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-[var(--font-heading)] font-bold mb-6 text-balance">
            Everything You Need to <span className="gradient-text">Automate Sales</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Our comprehensive suite of tools helps you manage customer conversations, process orders, and grow your
            business effortlessly.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group glass-card rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
