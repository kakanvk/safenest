"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Phone,
  Scale,
  AlertTriangle,
  Brain,
  Users,
  ExternalLink,
  ChevronRight,
  Shield,
  Search,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface SupportOrganization {
  id: string
  name: string
  category:
    "mental" | "legal" | "emergency" | "community" | "telecom" | "platform"
  description: string
  phone?: string
  website?: string
  hours?: string
  free?: boolean
  email?: string
}

const supportOrganizations: SupportOrganization[] = [
  // Tổng đài hỗ trợ tâm lý
  {
    id: "hotline-tam-hoan",
    name: "Tổng đài Tâm lý 1800-1212",
    category: "mental",
    description: "Hỗ trợ tâm lý miễn phí 24/7 cho trẻ em và thanh thiếu niên",
    phone: "1800-1212",
    hours: "24/7",
    free: true,
  },
  {
    id: "ung-ho-bi-bo",
    name: "Đường dây nóng 111",
    category: "mental",
    description: "Hỗ trợ trẻ em và người dân gặp khó khăn, bị bạo lực, xâm hại",
    phone: "111",
    hours: "24/7",
    free: true,
  },
  {
    id: "ho-tro-bi-bo",
    name: "Trung tâm Hỗ trợ nạn nhân bị bạo lực",
    category: "emergency",
    description: "Hỗ trợ tư vấn pháp lý và tâm lý cho nạn nhân bạo lực",
    phone: "1900-1234",
    website: "https://hotrongtuongtac.gov.vn",
    hours: "8:00 - 17:00",
    free: true,
  },
  // Hỗ trợ pháp lý
  {
    id: "phunu-tphcm",
    name: "Trung tâm Phụ nữ Thành phố HCM",
    category: "legal",
    description: "Tư vấn pháp lý, hỗ trợ nạn nhân bạo lực gia đình",
    phone: "1900-9999",
    website: "https://phunu.hochiminhcity.gov.vn",
    hours: "8:00 - 17:00",
    free: true,
  },
  {
    id: "bo-lao-dong",
    name: "Bộ Lao động - Thương binh và Xã hội",
    category: "legal",
    description: "Cơ quan quản lý nhà nước về bảo vệ trẻ em",
    website: "https://molisa.gov.vn",
    hours: "8:00 - 17:00",
    free: true,
  },
  // Trẻ em
  {
    id: "tre-em-vietnam",
    name: "Quỹ Bảo vệ Trẻ em Việt Nam",
    category: "community",
    description: "Bảo vệ quyền trẻ em, hỗ trợ trẻ em gặp nguy hiểm",
    phone: "1800-9090",
    hours: "24/7",
    free: true,
  },
  {
    id: "to-chuc-tre-em",
    name: "Tổ chức Plan International Việt Nam",
    category: "community",
    description: "Hỗ trợ thanh thiếu niên, đặc biệt là trẻ em gái",
    website: "https://plan.org.au",
    hours: "8:00 - 17:00",
    free: true,
  },
  {
    id: "save-the-children",
    name: "Tổ chức Save the Children Việt Nam",
    category: "community",
    description:
      "Bảo vệ và hỗ trợ trẻ em, đặc biệt trong các tình huống khẩn cấp",
    website: "https://savethechildren.vn",
    hours: "8:00 - 17:00",
    free: true,
  },
  // Sức khỏe tâm thần
  {
    id: "y-me-tinhthan",
    name: "Viện Sức khỏe Tâm thần Quốc gia",
    category: "mental",
    description: "Khám và điều trị các vấn đề sức khỏe tâm thần",
    phone: "1900-9091",
    website: "https://npihp.com.vn",
    hours: "7:30 - 16:30",
    free: false,
  },
  // Bảo vệ người dùng mạng
  {
    id: "cuc-an-toan-thong-tin",
    name: "Cục An toàn Thông tin",
    category: "platform",
    description:
      "Tiếp nhận phản ánh về lừa đảo, mạo danh, nội dung độc hại trên mạng",
    phone: "1800-9099",
    website: "https://ais.gov.vn",
    email: "hotro@ais.gov.vn",
    hours: "24/7",
    free: true,
  },
  // Hỗ trợ qua nhà mạng
  {
    id: "viettel-chan-lam-tin-nhan",
    name: "Viettel - Chặn tin nhắn rác, cuộc gọi rác",
    category: "telecom",
    description:
      "Dịch vụ chặn tin nhắn rác, cuộc gọi rác, tin nhắn lừa đảo từ nhà mạng Viettel",
    phone: "1800-8098",
    website: "https://viettel.com.vn",
    hours: "24/7",
    free: true,
  },
  {
    id: "vnpt-chan-lam-tin-nhan",
    name: "VNPT - Chặn tin nhắn rác, cuộc gọi rác",
    category: "telecom",
    description:
      "Dịch vụ chặn tin nhắn rác, cuộc gọi rác, tin nhắn lừa đảo từ nhà mạng VNPT",
    phone: "1800-1099",
    website: "https://vnpt.vn",
    hours: "24/7",
    free: true,
  },
  {
    id: "mobifone-chan-lam-tin-nhan",
    name: "Mobifone - Chặn tin nhắn rác, cuộc gọi rác",
    category: "telecom",
    description:
      "Dịch vụ chặn tin nhắn rác, cuộc gọi rác, tin nhắn lừa đảo từ nhà mạng Mobifone",
    phone: "1800-1099",
    website: "https://mobifone.vn",
    hours: "24/7",
    free: true,
  },
  // Cộng đồng
  {
    id: "cong-doan-vn",
    name: "Công đoàn Việt Nam",
    category: "community",
    description: "Hỗ trợ người lao động trẻ, bảo vệ quyền lợi",
    phone: "1800-8888",
    website: "https://congdoan.vn",
    hours: "8:00 - 17:00",
    free: true,
  },
  {
    id: "vusta",
    name: "Hội Liên hiệp Phụ nữ Việt Nam",
    category: "community",
    description: "Hỗ trợ phụ nữ và trẻ em gái, bảo vệ quyền lợi",
    phone: "1900-1515",
    website: "https://hoiphunu.org.vn",
    hours: "8:00 - 17:00",
    free: true,
  },
]

const categoryConfig = {
  mental: {
    label: "Sức khỏe tâm thần",
    icon: Brain,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  legal: {
    label: "Hỗ trợ pháp lý",
    icon: Scale,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  emergency: {
    label: "Khẩn cấp",
    icon: AlertTriangle,
    color: "text-red-500",
    bg: "bg-red-500/10",
  },
  community: {
    label: "Cộng đồng",
    icon: Users,
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  telecom: {
    label: "Nhà mạng",
    icon: Phone,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
  },
  platform: {
    label: "Bảo vệ người dùng",
    icon: Shield,
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
  },
}

type FilterCategory =
  | "all"
  | "mental"
  | "legal"
  | "emergency"
  | "community"
  | "telecom"
  | "platform"

export function SupportHub() {
  const [filter, setFilter] = useState<FilterCategory>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredOrgs = supportOrganizations.filter((org) => {
    const categoryMatch = filter === "all" || org.category === filter
    const searchLower = searchQuery.toLowerCase()
    const searchMatch =
      !searchQuery ||
      org.name.toLowerCase().includes(searchLower) ||
      org.description.toLowerCase().includes(searchLower) ||
      org.phone?.includes(searchLower) ||
      categoryConfig[org.category].label.toLowerCase().includes(searchLower)
    return categoryMatch && searchMatch
  })

  return (
    <section id="support" className="bg-muted/30 py-10 sm:py-16">
      <div className="mx-auto max-w-5xl px-4">
        {/* Section Header */}
        <div className="mb-6 sm:mb-10 text-center">
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
            Liên hệ tổ chức hỗ trợ
          </h2>
          <p className="mx-auto mt-3 sm:mt-4 max-w-xl text-sm sm:text-base text-muted-foreground px-2">
            Danh sách các tổ chức uy tín sẵn sàng hỗ trợ bạn. Tất cả đều miễn
            phí hoặc có hỗ trợ tài chính.
          </p>
        </div>

        {/* Search Input */}
        <div className="mb-4 sm:mb-6">
          <div className="relative max-w-md mx-auto px-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Tìm kiếm..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-input bg-background py-2 pl-10 pr-10 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 focus:border-ring transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          {searchQuery && (
            <p className="text-center text-xs sm:text-sm text-muted-foreground mt-2">
              Tìm thấy {filteredOrgs.length} kết quả cho "{searchQuery}"
            </p>
          )}
        </div>

        {/* Filter Buttons */}
        <div className="mb-6 sm:mb-8 flex flex-wrap justify-start sm:justify-center gap-1.5 sm:gap-2 overflow-x-auto px-2 sm:px-0 pb-2 -mx-4 sm:mx-0">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter("all")}
            className="gap-1.5 sm:gap-2 shrink-0"
          >
            Tất cả
          </Button>
          {(Object.keys(categoryConfig) as FilterCategory[])
            .filter((k) => k !== "all")
            .map((category) => {
              const config = categoryConfig[category]
              const Icon = config.icon
              return (
                <Button
                  key={category}
                  variant={filter === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(category)}
                  className="gap-1.5 sm:gap-2 shrink-0"
                >
                  <Icon className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="hidden sm:inline">{config.label}</span>
                </Button>
              )
            })}
        </div>

        {/* Organizations Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {filteredOrgs.map((org) => {
            const config = categoryConfig[org.category]
            const Icon = config.icon
            return (
              <div
                key={org.id}
                className="group rounded-xl border border-border/50 bg-card p-4 sm:p-5 transition-all hover:border-primary/30 hover:shadow-md overflow-hidden"
              >
                {/* Header */}
                <div className="flex items-start gap-3 sm:gap-4">
                  <div
                    className={cn(
                      "flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl",
                      config.bg
                    )}
                  >
                    <Icon className={cn("h-5 w-5 sm:h-6 sm:w-6", config.color)} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1 sm:gap-2">
                      <h3 className="truncate font-semibold text-foreground text-sm sm:text-base">
                        {org.name}
                      </h3>
                      {org.free && (
                        <span className="inline-flex shrink-0 items-center rounded-full bg-green-500/10 px-1.5 py-0.5 text-[10px] sm:text-xs font-medium text-green-600 dark:text-green-400">
                          Miễn phí
                        </span>
                      )}
                    </div>
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 text-[10px] sm:text-xs font-medium mt-0.5",
                        config.color
                      )}
                    >
                      <Icon className="h-3 w-3" />
                      {config.label}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-muted-foreground line-clamp-2">
                  {org.description}
                </p>

                {/* Contact Info */}
                <div className="mt-3 sm:mt-4 flex flex-wrap gap-2">
                  {org.phone && (
                    <a
                      href={`tel:${org.phone}`}
                      className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-primary/10 px-2 sm:px-3 py-1 text-xs sm:text-sm font-medium text-primary transition-colors hover:bg-primary/20"
                    >
                      <Phone className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span className="truncate">{org.phone}</span>
                    </a>
                  )}
                  {org.email && (
                    <a
                      href={`mailto:${org.email}`}
                      className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-muted px-2 sm:px-3 py-1 text-xs sm:text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/80"
                    >
                      <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4 shrink-0" />
                      <span className="hidden sm:inline truncate max-w-[150px]">{org.email}</span>
                    </a>
                  )}
                  {org.website && (
                    <a
                      href={org.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 sm:gap-2 rounded-full bg-muted px-2 sm:px-3 py-1 text-xs sm:text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/80"
                    >
                      <ExternalLink className="h-3 w-3 sm:h-4 sm:w-4 shrink-0" />
                      <span className="hidden sm:inline">Website</span>
                      <ChevronRight className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                    </a>
                  )}
                </div>

                {/* Hours */}
                {org.hours && (
                  <p className="mt-2 sm:mt-3 text-[10px] sm:text-xs text-muted-foreground">
                    Giờ: {org.hours}
                  </p>
                )}
              </div>
            )
          })}
        </div>

        {/* Empty State */}
        {filteredOrgs.length === 0 && (
          <div className="py-12 text-center text-muted-foreground">
            <Search className="mx-auto mb-4 h-12 w-12 opacity-30" />
            <p>{searchQuery ? `Không tìm thấy kết quả cho "${searchQuery}"` : "Không có tổ chức nào trong danh mục này"}</p>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="mt-2 text-sm text-primary hover:underline"
              >
                Xóa tìm kiếm
              </button>
            )}
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-8 sm:mt-10 rounded-lg bg-muted/50 p-3 sm:p-4">
          <p className="text-xs sm:text-sm text-muted-foreground">
            <strong className="text-foreground">Lưu ý:</strong> Danh sách trên
            được cập nhật thường xuyên. Nếu bạn cần hỗ trợ ngay lập tức, hãy gọi
            đường dây nóng{" "}
            <strong className="text-foreground">1800-1212</strong> để được kết
            nối với tư vấn viên.
          </p>
        </div>
      </div>
    </section>
  )
}
