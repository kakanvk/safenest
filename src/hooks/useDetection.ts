import { useState, useCallback } from "react";
import { analyzeContent, type AnalysisResult } from "@/lib/riskAnalyzer";

interface DetectionState {
  isAnalyzing: boolean;
  result: AnalysisResult | null;
  error: string | null;
}

export function useDetection() {
  const [state, setState] = useState<DetectionState>({
    isAnalyzing: false,
    result: null,
    error: null,
  });

  const analyze = useCallback(async (content: string) => {
    if (!content.trim()) {
      setState((prev) => ({ ...prev, error: "Vui lòng nhập nội dung để phân tích" }));
      return;
    }

    setState({ isAnalyzing: true, result: null, error: null });

    try {
      const result = await analyzeContent(content);
      setState({ isAnalyzing: false, result, error: null });
    } catch (err) {
      setState({
        isAnalyzing: false,
        result: null,
        error: "Đã xảy ra lỗi khi phân tích. Vui lòng thử lại.",
      });
    }
  }, []);

  const reset = useCallback(() => {
    setState({ isAnalyzing: false, result: null, error: null });
  }, []);

  return {
    ...state,
    analyze,
    reset,
  };
}
