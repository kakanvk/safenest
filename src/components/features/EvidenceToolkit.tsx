"use client";

import { useState } from "react";
import { useEvidence } from "@/hooks/useEvidence";
import { Button } from "@/components/ui/button";
import { EvidencePDF } from "@/components/features/EvidencePDF";
import {
  FileText,
  Camera,
  Link,
  Clock,
  Trash2,
  Download,
  CheckCircle2,
  Copy,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function EvidenceToolkit() {
  const { evidences, addEvidence, removeEvidence, clearAllEvidence, generateReport } = useEvidence();
  const [showReport, setShowReport] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleAddText = () => {
    const content = prompt("Nhập nội dung cần lưu:");
    if (content?.trim()) {
      addEvidence({ type: "text", content: content.trim() });
    }
  };

  const handleAddLink = () => {
    const url = prompt("Nhập đường dẫn:");
    if (url?.trim()) {
      addEvidence({ type: "link", content: url.trim(), platform: window.location.hostname });
    }
  };

  const handleCopyContent = (id: string, content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatTimestamp = (date: Date) => {
    return new Intl.DateTimeFormat("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  return (
    <section id="evidence" className="py-16 sm:py-10 bg-muted/30">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 text-center">
          <div className="inline-flex items-center justify-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4">
            <Camera className="h-4 w-4" />
            <span>Hỗ trợ bằng chứng</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">
            Lưu bằng chứng an toàn
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Thu thập và lưu trữ bằng chứng một cách có hệ thống. Mọi thứ được lưu cục bộ trên thiết bị của bạn.
          </p>
        </div>

        {/* Add Evidence Buttons */}
        <div className="grid gap-4 sm:grid-cols-3 mb-8">
          <Button
            variant="outline"
            className="h-auto py-4 flex-col gap-2"
            onClick={handleAddText}
          >
            <FileText className="h-5 w-5" />
            <span className="text-sm">Lưu văn bản</span>
          </Button>
          <Button
            variant="outline"
            className="h-auto py-4 flex-col gap-2"
            onClick={handleAddLink}
          >
            <Link className="h-5 w-5" />
            <span className="text-sm">Lưu đường dẫn</span>
          </Button>
          <Button
            variant="outline"
            className="h-auto py-4 flex-col gap-2"
            onClick={() => {
              const screenshot = prompt("Mô tả nội dung ảnh chụp màn hình:");
              if (screenshot?.trim()) {
                addEvidence({ type: "screenshot", content: screenshot.trim() });
              }
            }}
          >
            <Camera className="h-5 w-5" />
            <span className="text-sm">Ghi chú ảnh</span>
          </Button>
        </div>

        {/* Evidence List */}
        {evidences.length > 0 ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">
                Đã lưu ({evidences.length})
              </h3>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowReport(true)}
                  className="text-primary"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Xuất PDF
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearAllEvidence}
                  className="text-destructive"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Xóa tất cả
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              {evidences.map((evidence) => (
                <div
                  key={evidence.id}
                  className="group flex items-start gap-4 rounded-lg border border-border/50 bg-card p-4 transition-colors hover:border-primary/30"
                >
                  {/* Icon */}
                  <div className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                    evidence.type === "text" ? "bg-primary/10 text-primary" :
                    evidence.type === "link" ? "bg-blue-500/10 text-blue-500" :
                    "bg-amber-500/10 text-amber-600"
                  )}>
                    {evidence.type === "text" && <FileText className="h-5 w-5" />}
                    {evidence.type === "link" && <Link className="h-5 w-5" />}
                    {evidence.type === "screenshot" && <Camera className="h-5 w-5" />}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0 space-y-1">
                    <p className="text-sm font-medium truncate">{evidence.content}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{formatTimestamp(evidence.timestamp)}</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {evidence.type === "link" && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => window.open(evidence.content, "_blank")}
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => handleCopyContent(evidence.id, evidence.content)}
                    >
                      {copiedId === evidence.id ? (
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive"
                      onClick={() => removeEvidence(evidence.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <FileText className="h-12 w-12 mx-auto mb-4 opacity-30" />
            <p>Chưa có bằng chứng nào được lưu</p>
            <p className="text-sm mt-1">Sử dụng các nút bên trên để thêm bằng chứng</p>
          </div>
        )}

        {/* PDF Export Modal */}
        {showReport && (
          <EvidencePDF
            report={generateReport()}
            onClose={() => setShowReport(false)}
          />
        )}
      </div>
    </section>
  );
}
