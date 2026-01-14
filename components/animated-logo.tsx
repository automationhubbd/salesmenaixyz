"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"

interface AnimatedLogoProps {
  size?: number
  className?: string
  showText?: boolean
}

export function AnimatedLogo({ size = 56, className = "", showText = true }: AnimatedLogoProps) {
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <div className="bg-muted animate-pulse rounded-full" style={{ width: size, height: size }} />
        {showText && <div className="h-6 w-32 bg-muted animate-pulse rounded" />}
      </div>
    )
  }

  const isDark = resolvedTheme === "dark"
  const color = isDark ? "#ffffff" : "#7c3aed"

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div
        className="relative flex items-center justify-center animate-float"
        style={{
          width: size,
          height: size,
          filter: isDark
            ? "drop-shadow(0 0 14px rgba(255,255,255,0.6))"
            : "drop-shadow(0 0 12px rgba(124,58,237,0.6))",
        }}
      >
        <svg viewBox="0 0 64 64" aria-hidden="true" className="w-full h-full">
          <g>
            <circle cx="30" cy="30" r="20" fill="none" stroke={color} strokeWidth={3.4} />
            <path
              d="M26 48 L24 56 L31 49"
              fill="none"
              stroke={color}
              strokeWidth={3.4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          <g className="origin-center animate-rotate-slow" style={{ animationDuration: "8s" }}>
            <circle cx="34" cy="30" r="10" fill="none" stroke={color} strokeWidth={2.4} />

            <path d="M34 18 L34 22" stroke={color} strokeWidth={2.1} strokeLinecap="round" />
            <path d="M34 38 L34 42" stroke={color} strokeWidth={2.1} strokeLinecap="round" />
            <path d="M24 30 L28 30" stroke={color} strokeWidth={2.1} strokeLinecap="round" />
            <path d="M40 30 L44 30" stroke={color} strokeWidth={2.1} strokeLinecap="round" />
            <path d="M27 23 L30 26" stroke={color} strokeWidth={2.1} strokeLinecap="round" />
            <path d="M27 37 L30 34" stroke={color} strokeWidth={2.1} strokeLinecap="round" />
            <path d="M38 26 L41 23" stroke={color} strokeWidth={2.1} strokeLinecap="round" />
            <path d="M38 34 L41 37" stroke={color} strokeWidth={2.1} strokeLinecap="round" />

            <path
              d="M25 25 C26.5 23.5 28.5 22.5 30.5 22"
              fill="none"
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
            />
            <path
              d="M43 35 C41.5 36.5 39.5 37.5 37.5 38"
              fill="none"
              stroke={color}
              strokeWidth={2}
              strokeLinecap="round"
            />

            <circle cx="41.5" cy="37" r="4.2" fill="none" stroke={color} strokeWidth={2.1} />
            <path d="M40.2 35.5L43 37l-2.8 1.5v-3z" fill={color} />
          </g>
        </svg>
      </div>
      {showText && (
        <span className="font-[var(--font-heading)] font-bold text-xl gradient-text">
          Salesman Chatbot
        </span>
      )}
    </div>
  )
}
