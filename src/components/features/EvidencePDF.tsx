"use client";

import { useCallback } from "react";
import { Button } from "@/components/ui/button";
import { X, Download, FileText } from "lucide-react";

interface ReportData {
  generatedAt: string;
  totalItems: number;
  items: Array<{
    type: string;
    content: string;
    timestamp: string;
    platform?: string;
  }>;
}

interface EvidencePDFProps {
  report: ReportData;
  onClose: () => void;
}

export function EvidencePDF({ report, onClose }: EvidencePDFProps) {
  const handleDownload = useCallback(() => {
    // Create HTML content for printing
    const content = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Báo cáo bằng chứng - SafeNest</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; padding: 40px; color: #1a1a1a; line-height: 1.6; }
    .header { text-align: center; margin-bottom: 40px; padding-bottom: 20px; border-bottom: 2px solid #0D9488; }
    .logo { font-size: 24px; font-weight: bold; color: #0D9488; }
    .title { font-size: 18px; margin-top: 10px; color: #666; }
    .meta { margin-top: 20px; font-size: 12px; color: #888; }
    .summary { background: #f0fdfa; padding: 20px; border-radius: 8px; margin-bottom: 30px; }
    .summary h2 { font-size: 14px; color: #0D9488; margin-bottom: 10px; }
    .summary p { font-size: 14px; }
    .evidence-item { padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px; margin-bottom: 15px; page-break-inside: avoid; }
    .evidence-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
    .evidence-type { font-size: 12px; font-weight: 600; text-transform: uppercase; color: #0D9488; }
    .evidence-time { font-size: 11px; color: #888; }
    .evidence-content { font-size: 14px; word-break: break-all; }
    .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center; font-size: 11px; color: #888; }
    @media print { body { padding: 20px; } }
  </style>
</head>
<body>
  <div class="header">
    <div class="logo">SafeNest</div>
    <div class="title">Báo cáo bằng chứng sự việc</div>
    <div class="meta">
      Ngày tạo: ${new Date(report.generatedAt).toLocaleString("vi-VN")}<br>
      Mã hồ sơ: SN-${Date.now().toString(36).toUpperCase()}
    </div>
  </div>

  <div class="summary">
    <h2>Tổng quan</h2>
    <p>Tổng số bằng chứng: <strong>${report.totalItems}</strong></p>
    <p>Thời gian ghi nhận: ${report.items.length > 0 ? 
      `${new Date(report.items[report.items.length - 1].timestamp).toLocaleDateString("vi-VN")} - ${new Date(report.items[0].timestamp).toLocaleDateString("vi-VN")}` : 
      "N/A"}</p>
  </div>

  <h3 style="font-size: 14px; color: #666; margin-bottom: 15px;">Chi tiết bằng chứng</h3>
  
  ${report.items.map((item, index) => `
    <div class="evidence-item">
      <div class="evidence-header">
        <span class="evidence-type">${item.type === "text" ? "Văn bản" : item.type === "link" ? "Đường dẫn" : "Ảnh chụp màn hình"} #${index + 1}</span>
        <span class="evidence-time">${new Date(item.timestamp).toLocaleString("vi-VN")}</span>
      </div>
      <div class="evidence-content">${item.content}</div>
      ${item.platform ? `<div style="font-size: 11px; color: #888; margin-top: 5px;">Nền tảng: ${item.platform}</div>` : ""}
    </div>
  `).join("")}

  <div class="footer">
    <p>Báo cáo này được tạo bởi SafeNest - Nền tảng an toàn trực tuyến ứng dụng AI</p>
    <p>Website: safenest.heykaka.dev | Mục đích: Hỗ trợ ghi nhận và báo cáo bạo lực mạng</p>
  </div>
</body>
</html>
    `;

    // Open print dialog
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(content);
      printWindow.document.close();
      printWindow.onload = () => {
        printWindow.print();
      };
    }
  }, [report]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md rounded-2xl bg-card p-6 shadow-xl">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-1.5 hover:bg-muted transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-center mb-6">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
            <FileText className="h-8 w-8" />
          </div>
          <h3 className="font-heading text-xl font-semibold">Xuất báo cáo PDF</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Báo cáo gồm {report.totalItems} bằng chứng đã được lưu
          </p>
        </div>

        <div className="space-y-3">
          <Button
            onClick={handleDownload}
            className="w-full"
          >
            <Download className="mr-2 h-4 w-4" />
            Tải về / In
          </Button>
          <Button
            variant="outline"
            onClick={onClose}
            className="w-full"
          >
            Đóng
          </Button>
        </div>

        <p className="mt-4 text-xs text-center text-muted-foreground">
          Báo cáo sẽ mở trong cửa sổ mới. Sử dụng Ctrl+P để in hoặc lưu thành PDF.
        </p>
      </div>
    </div>
  );
}
