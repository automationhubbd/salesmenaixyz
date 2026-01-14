import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>
        
        <h1 className="text-4xl font-bold mb-8">Refund Policy</h1>
        
        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. Refund Eligibility</h2>
            <p>
              We offer a full money-back guarantee for all purchases made on our website within 7 days of the purchase date.
              If you are not satisfied with the product that you have purchased from us, you can get your money back no questions asked.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. Processing Time</h2>
            <p>
              Refunds are processed within 5-10 business days. The time it takes for the refund to appear in your account depends on your payment method and financial institution.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. Contact Us</h2>
            <p>
              If you have any questions about our Returns and Refunds Policy, please contact us:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>By email: support@salesmanchatbot.online</li>
              <li>By phone: +8801956871403</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  )
}
