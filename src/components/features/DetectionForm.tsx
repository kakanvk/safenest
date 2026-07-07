"use client";

import { useState } from "react";
import { useDetection } from "@/hooks/useDetection";
import { Button } from "@/components/ui/button";
import { DetectionFormSkeleton } from "@/components/shared/LoadingSkeleton";
import { DetectionResult } from "@/components/features/DetectionResult";
import { ScanSearch, Upload, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export function DetectionForm() {
  const [content, setContent] = useState("");
  const { isAnalyzing, result, error, analyze, reset } = useDetection();
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      // For now, we'll just store the filename
      // In production, you could use OCR to extract text from images
      setContent((prev) => prev + `\n[Tệp: ${file.name}]`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    analyze(content);
  };

  const handleReset = () => {
    setContent("");
    setFileName(null);
    reset();
  };

  return (
    <section id="detect" className="py-16 sm:py-10">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight">
            Phân tích nội dung nghi ngờ
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Dán nội dung tin nhắn, bình luận hoặc tải lên ảnh chụp màn hình.
            Hệ thống AI sẽ phân tích và đánh giá mức độ nguy hiểm.
          </p>
        </div>

        {/* Form */}
        <div className="rounded-2xl border border-border/50 bg-card p-6 sm:p-8 shadow-sm">
          {!result ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Text Input */}
              <div className="space-y-2">
                <label htmlFor="content" className="text-sm font-medium">
                  Nội dung cần phân tích
                </label>
                <textarea
                  id="content"
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Dán nội dung tin nhắn, bình luận hoặc bài đăng nghi ngờ..."
                  className={cn(
                    "min-h-[160px] w-full rounded-lg border border-input bg-background px-4 py-3",
                    "text-sm placeholder:text-muted-foreground",
                    "focus:outline-none focus:ring-2 focus:ring-ring/50 focus:border-ring",
                    "resize-y transition-colors"
                  )}
                  disabled={isAnalyzing}
                />
                <p className="text-xs text-muted-foreground">
                  Nội dung được phân tích cục bộ, không lưu trữ trên máy chủ
                </p>
              </div>

              {/* File Upload */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Hoặc tải lên ảnh chụp màn hình
                </label>
                <div className="relative">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    disabled={isAnalyzing}
                  />
                  <div className={cn(
                    "flex items-center justify-center gap-3 rounded-lg border-2 border-dashed border-border p-6",
                    "text-muted-foreground hover:border-primary/50 hover:text-foreground transition-colors",
                    isAnalyzing && "opacity-50 cursor-not-allowed"
                  )}>
                    <Upload className="h-5 w-5" />
                    <span>{fileName || "Click để chọn tệp"}</span>
                  </div>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="rounded-lg bg-destructive/10 text-destructive text-sm p-3">
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full h-12 text-base font-medium"
                disabled={isAnalyzing || !content.trim()}
              >
                {isAnalyzing ? (
                  <>
                    <span className="animate-spin mr-2">⏳</span>
                    Đang phân tích...
                  </>
                ) : (
                  <>
                    <ScanSearch className="mr-2 h-5 w-5" />
                    Phân tích ngay
                  </>
                )}
              </Button>
            </form>
          ) : (
            <div className="space-y-6">
              <DetectionResult result={result} />

              <Button
                onClick={handleReset}
                variant="outline"
                className="w-full"
              >
                Phân tích nội dung khác
              </Button>
            </div>
          )}

          {/* Loading State */}
          {isAnalyzing && <DetectionFormSkeleton />}
        </div>

        {/* Privacy Notice */}
        <div className="mt-6 flex items-start gap-3 rounded-lg bg-muted/50 p-4">
          <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-medium text-foreground">Quyền riêng tư của bạn được bảo vệ</p>
            <p className="text-muted-foreground mt-1">
              Nội dung bạn nhập không được lưu trữ hay chia sẻ. Mọi phân tích diễn ra cục bộ trên thiết bị của bạn.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
