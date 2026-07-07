"use client"

import { useState, useEffect } from "react"
import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  Shield,
  Sun,
  Moon,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  ScanSearch,
  FileText,
  MessageCircle,
  HeartHandshake,
  LayoutDashboard,
  Settings,
  Trash2,
  Clock,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Link, useLocation } from "react-router-dom"

const navItems = [
  { id: "home", label: "Trang chủ", href: "/", icon: LayoutDashboard },
  { id: "detect", label: "Nhận diện", href: "/detect", icon: ScanSearch },
  { id: "evidence", label: "Bằng chứng", href: "/evidence", icon: FileText },
  { id: "chat", label: "Trò chuyện", href: "/chat", icon: MessageCircle },
  { id: "support", label: "Hỗ trợ", href: "/support", icon: HeartHandshake },
]

interface SidebarLayoutProps {
  children: React.ReactNode
}

export function SidebarLayout({ children }: SidebarLayoutProps) {
  const { theme, setTheme } = useTheme()
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [autoDeleteDays, setAutoDeleteDays] = useState(() => {
    try {
      return localStorage.getItem("autoDeleteDays") || "30"
    } catch {
      return "30"
    }
  })
  const location = useLocation()

  const performPeriodicCleanup = (timeStr: string) => {
    if (!timeStr || timeStr === "never") return

    const milliseconds = timeStr.endsWith("h")
      ? parseInt(timeStr.slice(0, -1), 10) * 60 * 60 * 1000
      : parseInt(timeStr, 10) * 24 * 60 * 60 * 1000

    if (isNaN(milliseconds)) return

    const now = new Date()
    const cutoffTime = now.getTime() - milliseconds

    // Cleanup Chat Messages
    try {
      const chatStored = localStorage.getItem("safenest_chat_messages")
      if (chatStored) {
        const messages = JSON.parse(chatStored)
        if (Array.isArray(messages)) {
          const filteredMessages = messages.filter((msg) => {
            if (msg.id === "welcome") return true
            const msgTime = new Date(msg.timestamp).getTime()
            return msgTime >= cutoffTime
          })
          if (filteredMessages.length !== messages.length) {
            localStorage.setItem(
              "safenest_chat_messages",
              JSON.stringify(filteredMessages)
            )
          }
        }
      }
    } catch (err) {
      console.error("Error cleaning up chat messages:", err)
    }

    // Cleanup Evidence
    try {
      const evidenceStored = localStorage.getItem("safenest_evidence")
      if (evidenceStored) {
        const evidences = JSON.parse(evidenceStored)
        if (Array.isArray(evidences)) {
          const filteredEvidences = evidences.filter((ev) => {
            const evTime = new Date(ev.timestamp).getTime()
            return evTime >= cutoffTime
          })
          if (filteredEvidences.length !== evidences.length) {
            localStorage.setItem(
              "safenest_evidence",
              JSON.stringify(filteredEvidences)
            )
          }
        }
      }
    } catch (err) {
      console.error("Error cleaning up evidence:", err)
    }
  }

  const getAutoDeleteLabel = (val: string) => {
    if (val === "never") return "Không tự động"
    if (val === "1h") return "Sau 1 giờ"
    if (val === "2h") return "Sau 2 giờ"
    if (val === "8h") return "Sau 8 giờ"
    if (val === "1") return "Sau 1 ngày"
    return `Sau ${val} ngày`
  }

  // Run cleanup on mount
  useEffect(() => {
    try {
      const savedDays = localStorage.getItem("autoDeleteDays") || "30"
      performPeriodicCleanup(savedDays)
    } catch {
      // Ignore
    }
  }, [])

  const NavContent = ({ isMobile = false }) => (
    <div className={cn("flex h-full flex-col", isMobile ? "p-4" : "p-3")}>
      {/* Logo */}
      <div
        className={cn(
          "mb-8 flex items-center gap-3",
          collapsed && !isMobile ? "justify-center" : ""
        )}
      >
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Shield className="h-6 w-6" />
          </div>
          {(!collapsed || isMobile) && (
            <div className="flex flex-col">
              <span className="font-heading text-lg font-bold uppercase">
                SafeNest
              </span>
              <span className="text-xs text-muted-foreground">
                An toàn trực tuyến
              </span>
            </div>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href
          const Icon = item.icon
          return (
            <Link
              key={item.id}
              to={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                collapsed && !isMobile ? "justify-center px-2" : ""
              )}
            >
              <Icon
                className={cn(
                  "h-5 w-5 shrink-0",
                  isActive ? "text-primary-foreground" : ""
                )}
              />
              {(!collapsed || isMobile) && <span>{item.label}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Bottom actions */}
      <div
        className={cn(
          "space-y-2 border-t border-border/50 pt-4",
          collapsed && !isMobile ? "flex flex-col items-center" : ""
        )}
      >
        {/* Settings Button */}
        <Button
          variant="ghost"
          size={collapsed && !isMobile ? "icon" : "default"}
          className={cn(
            "w-full justify-start gap-3",
            collapsed && !isMobile ? "justify-center" : ""
          )}
          onClick={() => setSettingsOpen(true)}
        >
          <Settings className="h-5 w-5 shrink-0" />
          {(!collapsed || isMobile) && <span>Cài đặt</span>}
        </Button>

        {/* Collapse Toggle (desktop only) */}
        {!isMobile && (
          <Button
            variant="ghost"
            size="sm"
            className="w-full justify-start gap-3"
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
            {!collapsed && <span>Thu gọn</span>}
          </Button>
        )}
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 flex-col lg:flex",
          "border-r border-border/50 bg-card",
          "transition-all duration-300 ease-in-out",
          collapsed ? "w-[72px]" : "w-[260px]"
        )}
      >
        {NavContent({ isMobile: false })}
      </aside>

      {/* Mobile Header */}
      <div className="fixed top-0 right-0 left-0 z-50 border-b border-border/50 bg-card lg:hidden">
        <div className="flex h-14 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Shield className="h-4 w-4" />
            </div>
            <span className="font-heading font-semibold">SafeNest</span>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute top-0 bottom-0 left-0 w-[280px] overflow-y-auto bg-card">
            <div className="sticky top-0 z-10 flex justify-end bg-card p-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            <div className="min-h-[calc(100%-56px)]">
              {NavContent({ isMobile: true })}
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="min-h-screen flex-1 pt-14 lg:pt-0">{children}</main>

      {/* Settings Dialog */}
      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="max-w-md md:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Cài đặt
            </DialogTitle>
          </DialogHeader>

          <div className="w-full space-y-6 py-4">
            {/* Auto Delete Data */}
            <div className="flex items-center gap-4">
              <div className="flex flex-col items-start gap-2">
                <div className="flex items-center gap-2">
                  <Trash2 className="h-4 w-4 text-muted-foreground" />
                  <label className="text-sm font-medium whitespace-nowrap">
                    Tự động xóa dữ liệu
                  </label>
                </div>
                <p className="text-xs text-muted-foreground">
                  Dữ liệu cuộc trò chuyện và bằng chứng sẽ được tự động xóa sau
                  khoảng thời gian này để bảo vệ quyền riêng tư của bạn.
                </p>
              </div>
              <Select
                value={autoDeleteDays}
                onValueChange={(value) => value && setAutoDeleteDays(value)}
              >
                <SelectTrigger className="w-[160px]">
                  <SelectValue>
                    {getAutoDeleteLabel(autoDeleteDays)}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1h">1 giờ</SelectItem>
                  <SelectItem value="2h">2 giờ</SelectItem>
                  <SelectItem value="8h">8 giờ</SelectItem>
                  <SelectItem value="1">1 ngày</SelectItem>
                  <SelectItem value="7">7 ngày</SelectItem>
                  <SelectItem value="14">14 ngày</SelectItem>
                  <SelectItem value="30">30 ngày</SelectItem>
                  <SelectItem value="60">60 ngày</SelectItem>
                  <SelectItem value="90">90 ngày</SelectItem>
                  <SelectItem value="never">Không tự động xóa</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Divider */}
            <div className="border-t border-border/50" />

            {/* Theme Toggle */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col items-start gap-2">
                <div className="flex items-center gap-2">
                  {theme === "dark" ? (
                    <Moon className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <Sun className="h-4 w-4 text-muted-foreground" />
                  )}
                  <label className="text-sm font-medium">
                    Giao diện bóng tối / sáng
                  </label>
                </div>
                <p className="text-xs text-muted-foreground">
                  Chuyển đổi giữa chế độ nền tối và nền sáng.
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              >
                {theme === "dark" ? "Bật chế độ Sáng" : "Bật chế độ Tối"}
              </Button>
            </div>

            {/* Divider */}
            <div className="border-t border-border/50" />

            {/* Clear Data Now */}
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <div className="flex w-full flex-col items-start gap-2">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <label className="text-sm font-medium">
                    Xóa dữ liệu ngay
                  </label>
                </div>
                <p className="text-xs text-muted-foreground">
                  Xóa ngay lập tức tất cả dữ liệu được lưu trữ cục bộ.
                </p>
              </div>
              <Button
                variant="destructive"
                size="sm"
                className="w-full md:w-auto"
                onClick={() => {
                  localStorage.clear()
                  setSettingsOpen(false)
                  window.location.reload()
                }}
              >
                <Trash2 className="h-4 w-4" />
                Xóa tất cả dữ liệu
              </Button>
            </div>
          </div>

          <DialogFooter className="flex flex-row gap-2 justify-end">
            <Button variant="outline" onClick={() => setSettingsOpen(false)}>
              Đóng
            </Button>
            <Button
              onClick={() => {
                localStorage.setItem("autoDeleteDays", autoDeleteDays)
                performPeriodicCleanup(autoDeleteDays)
                setSettingsOpen(false)
              }}
            >
              Lưu cài đặt
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
