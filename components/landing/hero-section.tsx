"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, MessageCircle, Zap, CheckCircle2, Bot, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  const [mounted, setMounted] = useState(false)
  const [step, setStep] = useState(0)

  useEffect(() => {
    setMounted(true)
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4)
    }, 2600)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background selection:bg-primary/20 hero-gradient">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] animate-pulse delay-1000" />
        <div className="absolute top-[20%] right-[20%] w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[80px] animate-pulse delay-700" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-center lg:text-left space-y-8 max-w-2xl mx-auto lg:mx-0">
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 dark:bg-white/5 border border-white/20 backdrop-blur-sm shadow-sm transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <Sparkles className="w-3.5 h-3.5 text-pink-500" />
              <span className="text-xs font-medium text-foreground/80">Bangla-first AI Sales Automation</span>
            </div>

            <h1 className={`text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-foreground transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              Supercharge your sales with{" "}
              <span className="gradient-text">
                AI Chatbots
              </span>
            </h1>

            <p className={`text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0 transition-all duration-700 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              WhatsApp, Messenger, Instagram e auto reply diye 24/7 sales, support ar lead generate korun — shob Bangla te.
            </p>

            <div className={`flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-2 transition-all duration-700 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <Link href="/register">
                <Button
                  size="lg"
                  className="w-full sm:w-auto h-12 px-8 rounded-full font-semibold text-base shadow-[0_0_20px_rgba(var(--primary),0.3)] hover:shadow-[0_0_30px_rgba(var(--primary),0.5)] transition-shadow duration-300"
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Link>
              <Link href="#features">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto h-12 px-8 rounded-full font-semibold text-base border-primary/20 hover:bg-primary/5 hover:text-primary transition-colors"
                >
                  View Demo
                </Button>
              </Link>
            </div>

            <div className={`flex items-center justify-center lg:justify-start gap-6 pt-8 text-sm text-muted-foreground transition-all duration-700 delay-400 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>14-day free trial</span>
              </div>
            </div>
          </div>

          <div
            className={`relative transition-all duration-1000 delay-500 ${
              mounted ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <div className="relative mx-auto max-w-[360px] lg:max-w-[380px]">
              <div className="absolute -inset-10 bg-[conic-gradient(from_210deg_at_50%_30%,rgba(16,185,129,0.4),rgba(56,189,248,0.2),rgba(124,58,237,0.5),rgba(16,185,129,0.4))] opacity-70 blur-3xl" />

              <div className="relative w-full aspect-[9/16] rounded-[2rem] bg-slate-950 border border-white/10 shadow-[0_30px_80px_rgba(15,23,42,0.9)] overflow-hidden">
                <div className="absolute inset-px rounded-[1.9rem] bg-[radial-gradient(circle_at_20%_0%,rgba(16,185,129,0.2),transparent_60%),radial-gradient(circle_at_80%_100%,rgba(56,189,248,0.3),transparent_60%)]" />

                <div className="relative flex h-full flex-col">
                  <div className="px-4 pt-3 pb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-emerald-400/20 border border-emerald-400/40 flex items-center justify-center text-[11px] text-emerald-100">
                        WA
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-medium text-foreground">WhatsApp Store</span>
                        <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          online
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <span>3 new</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/70" />
                    </div>
                  </div>

                  <div className="flex-1 px-3 space-y-2 text-[11px] pt-1">
                    <div className="flex justify-start">
                      <div className="max-w-[78%] rounded-2xl rounded-tl-none bg-slate-900/80 border border-white/10 px-3 py-2 text-slate-100">
                        Hello bhai, headphone er best offer ta pathaite parben?
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <div className="max-w-[78%] rounded-2xl rounded-tr-none bg-emerald-500 text-emerald-50 px-3 py-2 shadow-lg shadow-emerald-500/40">
                        Sure! Apnar budget koto? Cash na online payment?
                      </div>
                    </div>

                    <div className="flex justify-start">
                      <div className="max-w-[72%] rounded-2xl rounded-tl-none bg-slate-900/80 border border-white/10 px-3 py-2 text-slate-100">
                        5k er moddhe jodi noise cancelling thake tahole perfect.
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <div className="max-w-[80%] rounded-2xl rounded-tr-none bg-primary text-primary-foreground px-3 py-2 shadow-lg shadow-primary/40">
                        Thik ache! Ekta Sony model recommend kortesi, WhatsApp thekei order confirm korte parben.
                      </div>
                    </div>
                  </div>

                  <div className="px-3 pb-3 pt-2 mt-auto">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                        <div className="flex gap-0.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400/70" />
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400/50" />
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400/40" />
                        </div>
                        <span>Chatbot typing auto reply...</span>
                      </div>
                      <span className="text-[10px] text-emerald-400 font-medium">+1 order ready</span>
                    </div>

                    <div className="flex items-center gap-2 rounded-full bg-slate-900/90 border border-white/10 px-3 py-1.5">
                      <span className="flex-1 text-[11px] text-slate-400">Quick reply: “Order confirm korun”</span>
                      <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-[9px] text-primary-foreground">
                        Send
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`mt-16 grid gap-4 md:grid-cols-3 max-w-4xl mx-auto transition-all duration-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="glass-card border-none px-4 py-3 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-primary/15 flex items-center justify-center text-primary">
              <Zap className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">1-click connect</p>
              <p className="text-xs text-muted-foreground">Facebook/Instagram page instantly connect korun.</p>
            </div>
          </div>
          <div className="glass-card border-none px-4 py-3 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-accent/15 flex items-center justify-center text-accent-foreground">
              <MessageCircle className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Auto reply preview</p>
              <p className="text-xs text-muted-foreground">Customer message aslei chatbot live reply dibe.</p>
            </div>
          </div>
          <div className="glass-card border-none px-4 py-3 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-400">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">Order & payment</p>
              <p className="text-xs text-muted-foreground">Inbox thekei order confirm o payment note hoye jai.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
