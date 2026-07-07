"use client";

import { Link } from "react-router-dom";
import {
  Shield,
  ScanSearch,
  FileText,
  MessageCircle,
  HeartHandshake,
  Lock,
  Brain,
  Heart,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    id: "detect",
    icon: ScanSearch,
    title: "Nhận diện quấy rối",
    description: "Phân tích nội dung nghi ngờ bằng AI",
    href: "/detect",
    color: "bg-blue-500/10 text-blue-500",
  },
  {
    id: "evidence",
    icon: FileText,
    title: "Lưu bằng chứng",
    description: "Thu thập và xuất báo cáo PDF",
    href: "/evidence",
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    id: "chat",
    icon: MessageCircle,
    title: "Trò chuyện hỗ trợ",
    description: "Chat ẩn danh với trợ lý tâm lý",
    href: "/chat",
    color: "bg-purple-500/10 text-purple-500",
  },
  {
    id: "support",
    icon: HeartHandshake,
    title: "Kết nối hỗ trợ",
    description: "Liên hệ tổ chức uy tín",
    href: "/support",
    color: "bg-green-500/10 text-green-500",
  },
];

const benefits = [
  {
    icon: Lock,
    title: "Bảo mật 100%",
    description: "Dữ liệu được xử lý cục bộ, không lưu trên máy chủ",
  },
  {
    icon: Brain,
    title: "AI phân tích thông minh",
    description: "Nhận diện nhiều loại bạo lực mạng khác nhau",
  },
  {
    icon: Heart,
    title: "Hỗ trợ tâm lý 24/7",
    description: "Luôn có người lắng nghe khi bạn cần",
  },
];

export function DashboardPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-8 lg:py-5">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute top-20 left-0 w-[300px] h-[300px] bg-primary/3 rounded-full blur-3xl" />
        </div>

        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-6">
            <Shield className="h-4 w-4" />
            <span>Nền tảng an toàn trực tuyến cho thanh thiếu niên</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            <span className="text-foreground">Detect</span>
            <span className="text-primary mx-2">·</span>
            <span className="text-foreground">Save Evidence</span>
            <span className="text-primary mx-2">·</span>
            <span className="text-foreground">Get Help</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-2xl">
            SafeNest là nền tảng AI giúp phát hiện sớm bạo lực mạng, 
            hỗ trợ lưu bằng chứng và kết nối bạn với các nguồn hỗ trợ đáng tin cậy.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Link
            to="/detect"
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/80 transition-colors"
          >
            <ScanSearch className="h-5 w-5" />
            Phân tích ngay
          </Link>
          <Link
            to="/chat"
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg border border-border bg-background text-foreground font-medium hover:bg-muted transition-colors"
          >
            <MessageCircle className="h-5 w-5" />
            Trò chuyện hỗ trợ
          </Link>
          </div>

          <p className="mt-4 text-sm text-muted-foreground">
            <Lock className="inline h-4 w-4 mr-1" />
            Không cần đăng ký - Sử dụng ẩn danh - Dữ liệu được bảo mật
          </p>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-6">
        <h2 className="font-heading text-xl font-semibold mb-4">Các tính năng</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link
                key={feature.id}
                to={feature.href}
                className="group text-left rounded-xl border border-border/50 bg-card p-5 transition-all hover:border-primary/30 hover:shadow-md hover:-translate-y-0.5"
              >
                <div className="flex items-start gap-4">
                  <div className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-xl", feature.color)}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-heading font-semibold">{feature.title}</h3>
                      <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12">
        <div className="rounded-2xl border border-border/50 bg-card p-6">
          <h2 className="font-heading text-xl font-semibold mb-6 text-center">
            Tại sao chọn SafeNest?
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div key={benefit.title} className="text-center">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-3">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-heading font-semibold">{benefit.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Shield className="h-4 w-4" />
            </div>
            <span className="font-heading font-semibold">SafeNest</span>
          </div>

          <p className="text-sm text-muted-foreground text-center sm:text-right max-w-md">
            Nếu bạn hoặc ai đó bạn biết đang gặp nguy hiểm, vui lòng liên hệ đường dây nóng: <strong className="text-foreground">1800-1212</strong>.
          </p>

          <p className="text-sm text-muted-foreground">
            © 2026 SafeNest
          </p>
        </div>
      </footer>
    </div>
  );
}
