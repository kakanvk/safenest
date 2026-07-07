"use client"

import { useEffect, useCallback, useMemo } from "react"
import { useLocation } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"

export function QuickExit() {
  const location = useLocation()
  const isChatPage = useMemo(() => location.pathname === "/chat", [location.pathname])

  const handleQuickExit = useCallback(() => {
    // Clear any sensitive data from localStorage
    sessionStorage.clear()
    // Redirect to a neutral site (Google)
    window.location.href = "https://www.google.com"
    // Fallback if the redirect doesn't work
    setTimeout(() => {
      window.location.href = "https://www.google.com"
    }, 100)
  }, [])

  // ESC key to exit
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleQuickExit()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [handleQuickExit])

  return (
    <div className={`fixed right-4 z-50 flex flex-col gap-2 sm:right-6 ${isChatPage ? "bottom-28" : "bottom-5"}`}>
      <Button
        onClick={handleQuickExit}
        className="text-destructive-foreground flex h-12 w-12 items-center justify-center rounded-full bg-destructive shadow-lg transition-all hover:scale-105 hover:bg-destructive/90 active:scale-95 text-white"
        aria-label="Thoát nhanh"
        title="Nhấn ESC hoặc click để thoát nhanh"
      >
        <LogOut className="h-5 w-5" />
      </Button>
    </div>
  )
}
