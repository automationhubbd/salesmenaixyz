"use client"

import { Check } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Starter",
    price: "999",
    period: "/month",
    description: "Perfect for small businesses just getting started",
    features: ["1 Social Media Account", "500 Messages/month", "Basic Analytics", "Email Support", "Order Management"],
    popular: false,
  },
  {
    name: "Professional",
    price: "2,499",
    period: "/month",
    description: "Best for growing businesses with more customers",
    features: [
      "5 Social Media Accounts",
      "5,000 Messages/month",
      "Advanced Analytics",
      "Priority Support",
      "Order Management",
      "Team Collaboration",
      "Custom Responses",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "4,999",
    period: "/month",
    description: "For large businesses with high volume needs",
    features: [
      "Unlimited Accounts",
      "Unlimited Messages",
      "Real-time Analytics",
      "24/7 Phone Support",
      "Order Management",
      "Team Collaboration",
      "Custom Responses",
      "API Access",
      "Dedicated Manager",
    ],
    popular: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-[var(--font-heading)] font-bold mb-6 text-balance">
            Simple, Transparent <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Choose the plan that fits your business. All plans include a 7-day free trial.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative glass-card rounded-3xl p-8 ${
                plan.popular ? "border-2 border-primary shadow-2xl scale-105" : "border border-border"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary to-accent text-white text-sm font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-xl font-semibold mb-2 text-foreground">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-foreground">৳{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Check className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link href="/register" className="block">
                <Button
                  className={`w-full font-semibold ${
                    plan.popular
                      ? "bg-primary hover:bg-primary/90"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
                >
                  Get Started
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
