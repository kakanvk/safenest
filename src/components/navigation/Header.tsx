"use client"

import { useState } from "react"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  Shield,
  Sun,
  Moon,
  Menu,
  X,
  ScanSearch,
  FileText,
  MessageCircle,
  HeartHandshake,
} from "lucide-react"

interface NavItem {
  id: string
  label: string
  icon: React.ReactNode
  href: string
}

const navItems: NavItem[] = [
  {
    id: "detect",
    label: "Nhận diện",
    icon: <ScanSearch className="h-4 w-4" />,
    href: "#detect",
  },
  {
    id: "evidence",
    label: "Bằng chứng",
    icon: <FileText className="h-4 w-4" />,
    href: "#evidence",
  },
  {
    id: "chat",
    label: "Trò chuyện",
    icon: <MessageCircle className="h-4 w-4" />,
    href: "#chat",
  },
  {
    id: "support",
    label: "Hỗ trợ",
    icon: <HeartHandshake className="h-4 w-4" />,
    href: "#support",
  },
]

export function Header() {
  const { theme, setTheme } = useTheme()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  const scrollToSection = (href: string) => {
    setMobileMenuOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/95 backdrop-blur-sm supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#" className="group flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-transform group-hover:scale-105">
            <Shield className="h-5 w-5" />
          </div>
          <span className="font-heading text-lg font-semibold uppercase">
            SafeNest
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              size="sm"
              className="gap-2 text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              onClick={() => scrollToSection(item.href)}
            >
              {item.icon}
              <span>{item.label}</span>
            </Button>
          ))}
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9"
            onClick={toggleTheme}
            aria-label={
              theme === "dark"
                ? "Chuyển sang chế độ sáng"
                : "Chuyển sang chế độ tối"
            }
          >
            <Sun
              className={cn(
                "h-4 w-4 transition-all",
                theme === "dark" && "scale-0 rotate-90"
              )}
            />
            <Moon
              className={cn(
                "absolute h-4 w-4 transition-all",
                theme === "light" && "scale-0 -rotate-90"
              )}
            />
          </Button>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="h-9 w-9 md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "overflow-hidden border-t border-border/50 bg-background transition-all duration-200 ease-out md:hidden",
          mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <nav className="flex flex-col gap-1 p-4">
          {navItems.map((item) => (
            <Button
              key={item.id}
              variant="ghost"
              className="h-12 justify-start gap-3"
              onClick={() => scrollToSection(item.href)}
            >
              {item.icon}
              <span>{item.label}</span>
            </Button>
          ))}
        </nav>
      </div>
    </header>
  )
}
