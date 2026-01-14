"use client"

import Image from "next/image"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Rahim Khan",
    role: "Owner, Fashion Store BD",
    image: "/bangladeshi-man-portrait-professional.jpg",
    content:
      "This chatbot has transformed my business. I used to miss so many messages at night, but now every customer gets instant responses. My sales have increased by 40%!",
    rating: 5,
  },
  {
    name: "Fatima Ahmed",
    role: "CEO, Beauty Hub",
    image: "/bangladeshi-woman-portrait-professional.jpg",
    content:
      "The order management feature is incredible. Customers can browse products, place orders, and get confirmation - all through chat. It's like having a 24/7 sales team.",
    rating: 5,
  },
  {
    name: "Kamal Hossain",
    role: "Manager, Tech Gadgets BD",
    image: "/bangladeshi-man-portrait-business.jpg",
    content:
      "Setup was super easy and the support team is amazing. Within a week, our response time went from hours to seconds. Highly recommend!",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 md:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-[var(--font-heading)] font-bold mb-6 text-balance">
            Loved by <span className="gradient-text">Businesses</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            See what our customers have to say about their experience with Salesman Chatbot.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="glass-card rounded-2xl p-6 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 text-pretty">"{testimonial.content}"</p>
              <div className="flex items-center gap-4">
                <Image
                  src={testimonial.image || "/placeholder.svg"}
                  alt={testimonial.name}
                  width={48}
                  height={48}
                  className="rounded-full"
                />
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
