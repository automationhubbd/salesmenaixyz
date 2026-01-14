"use client"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const faqs = [
  {
    question: "How does the chatbot work?",
    answer:
      "Our AI-powered chatbot connects to your social media accounts (WhatsApp, Messenger, Instagram) and automatically responds to customer messages based on your configured responses and product catalog. It can handle inquiries, take orders, and provide information 24/7.",
  },
  {
    question: "Is it difficult to set up?",
    answer:
      "Not at all! Our setup process takes less than 10 minutes. Simply connect your social media accounts, add your products, and configure your responses. No coding or technical knowledge required.",
  },
  {
    question: "Can I customize the chatbot responses?",
    answer:
      "Yes! You have full control over how the chatbot responds. You can create custom responses, set up automated workflows, and even define specific triggers for different types of messages.",
  },
  {
    question: "What happens if the chatbot can't answer a question?",
    answer:
      "When the chatbot encounters a question it can't answer, it automatically flags the conversation for human review and notifies your team. You can then take over the conversation seamlessly.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. We use enterprise-grade encryption for all data storage and transmission. Your customer data and business information are fully protected and never shared with third parties.",
  },
  {
    question: "Can I try before I buy?",
    answer:
      "Yes! All our plans come with a 7-day free trial. You can test all features and see how the chatbot works for your business before committing to a subscription.",
  },
]

export function FAQSection() {
  return (
    <section id="faq" className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-[var(--font-heading)] font-bold mb-6 text-balance">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Got questions? We've got answers. If you don't find what you're looking for, feel free to contact us.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="glass-card rounded-xl px-6 border-none">
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
