"use client";

import type { AnalysisResult } from "@/lib/riskAnalyzer";
import { RiskBadge, type RiskLevel } from "@/components/shared/RiskBadge";
import { ActionCard } from "@/components/shared/ActionCard";
import {
  ShieldAlert,
  UserX,
  Flag,
  Camera,
  Phone,
  Heart,
  Scale,
} from "lucide-react";

interface DetectionResultProps {
  result: AnalysisResult;
}

const riskLevelConfig: Record<RiskLevel, { title: string; description: string }> = {
  low: {
    title: "Nội dung có vẻ an toàn",
    description: "Không phát hiện dấu hiệu bạo lực hoặc quấy rối nghiêm trọng.",
  },
  medium: {
    title: "Cần thận trọng",
    description: "Phát hiện một số nội dung có thể gây khó chịu hoặc không phù hợp.",
  },
  high: {
    title: "Nội dung nguy hiểm",
    description: "Phát hiện dấu hiệu đe dọa, quấy rối hoặc bạo lực. Cần hành động ngay.",
  },
};

export function DetectionResult({ result }: DetectionResultProps) {
  const config = riskLevelConfig[result.riskLevel];

  return (
    <div className="space-y-6">
      {/* Risk Level Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <RiskBadge level={result.riskLevel} />
            <span className="text-sm text-muted-foreground">
              Điểm rủi ro: {result.score}/100
            </span>
          </div>
          <h3 className="font-heading text-xl font-semibold">{config.title}</h3>
          <p className="text-sm text-muted-foreground">{config.description}</p>
        </div>
        <ShieldAlert className={`h-12 w-12 shrink-0 ${
          result.riskLevel === "high" ? "text-risk-danger" :
          result.riskLevel === "medium" ? "text-risk-caution" : "text-risk-safe"
        }`} />
      </div>

      {/* AI Analysis */}
      <div className="rounded-lg bg-muted/50 p-4 space-y-3">
        <h4 className="text-sm font-medium">Phân tích chi tiết</h4>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {result.explanation}
        </p>
        {result.matchedKeywords.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-2">
            {result.matchedKeywords.map((keyword) => (
              <span
                key={keyword}
                className="inline-flex items-center rounded-full bg-destructive/10 px-2 py-0.5 text-xs text-destructive"
              >
                {keyword}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Action Suggestions */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium">Hành động được đề xuất</h4>
        <div className="grid gap-3 sm:grid-cols-2">
          {result.riskLevel === "high" && (
            <>
              <ActionCard
                icon={Camera}
                title="Lưu bằng chứng"
                description="Chụp và lưu lại nội dung để báo cáo"
                href="#evidence"
              />
              <ActionCard
                icon={Flag}
                title="Báo cáo nền tảng"
                description="Thông báo với quản trị viên mạng xã hội"
              />
              <ActionCard
                icon={Phone}
                title="Gọi hỗ trợ"
                description="Liên hệ đường dây nóng 1800xxxx"
                href="#support"
              />
              <ActionCard
                icon={Heart}
                title="Hỗ trợ tâm lý"
                description="Trò chuyện với chatbot hỗ trợ tinh thần"
                href="#chat"
              />
            </>
          )}
          {result.riskLevel === "medium" && (
            <>
              <ActionCard
                icon={UserX}
                title="Chặn người dùng"
                description="Ngăn chặn người gửi nội dung không phù hợp"
              />
              <ActionCard
                icon={Flag}
                title="Báo cáo nội dung"
                description="Thông báo cho nền tảng mạng xã hội"
              />
              <ActionCard
                icon={Heart}
                title="Chia sẻ với người thân"
                description="Kể cho người bạn tin tưởng"
              />
              <ActionCard
                icon={Camera}
                title="Lưu bằng chứng"
                description="Phòng trường hợp cần báo cáo sau"
                href="#evidence"
              />
            </>
          )}
          {result.riskLevel === "low" && (
            <>
              <ActionCard
                icon={Heart}
                title="Theo dõi cảm xúc"
                description="Ghi nhận cảm xúc của bạn khi đọc nội dung này"
              />
              <ActionCard
                icon={Scale}
                title="Tìm hiểu quyền của bạn"
                description="Biết quyền và cách bảo vệ bản thân"
                href="#support"
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
