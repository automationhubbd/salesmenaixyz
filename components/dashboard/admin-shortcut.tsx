"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export function AdminShortcut() {
  const router = useRouter()
  const [isAdminVisible, setIsAdminVisible] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl + F5 to toggle admin page
      if (e.ctrlKey && e.key === "F5") {
        e.preventDefault()
        if (isAdminVisible) {
          router.back()
          setIsAdminVisible(false)
        } else {
          router.push("/dashboard/admin")
          setIsAdminVisible(true)
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [router, isAdminVisible])

  return null
}
