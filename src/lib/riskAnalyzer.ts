import type { RiskLevel } from "@/components/shared/RiskBadge";

// Vietnamese keywords for harassment detection
const THREAT_KEYWORDS = [
  "giết", "chết", "tự sát", "treo cổ", "nhảy lầu", "tung clip", "phát tán",
  "đe dọa", "khủng bố", "hăm dọa", "sẽ hối hận", "đừng có mơ",
  "đánh", "đập", "bẻ gãy", "hành hung", "bạo lực",
];

const HARASSMENT_KEYWORDS = [
  "ngu", "ngốc", "dốt", "khùng", "điên", "bệnh", "quỷ", "ác",
  "xấu xa", "hèn", "nhục", "bêu", "r璚", "địt", "chửi",
  "bố láo", "mất dạy", "vô giáo dục", "cặn bã", "rác rưởi",
];

const MANIPULATION_KEYWORDS = [
  "yêu", "thích", "muốn gặp", "tới nhà", "đi chơi", "riêng tư",
  "không nói ai", "bí mật", "giữ bí mật", "chỉ mình tao", "tao với mày",
  "đừng kể ai", "nếu không", "thì đừng", "phải làm theo",
];

const EXTORTION_KEYWORDS = [
  "tiền", "chuyển khoản", "tài khoản", "vay", "nợ",
  "đưa đây", "gửi đây", "nếu không", "sẽ", "clip", "ảnh", "video",
  "đe dọa", "tống tiền", "bí mật", "phát tán",
];

interface AnalysisResult {
  riskLevel: RiskLevel;
  score: number;
  matchedKeywords: string[];
  categories: {
    threat: number;
    harassment: number;
    manipulation: number;
    extortion: number;
  };
  explanation: string;
  suggestions: string[];
}

function countKeywordMatches(text: string, keywords: string[]): { count: number; matches: string[] } {
  const lowerText = text.toLowerCase();
  const matches = keywords.filter((keyword) => lowerText.includes(keyword.toLowerCase()));
  return { count: matches.length, matches };
}

function analyzeText(text: string): AnalysisResult {
  const threatAnalysis = countKeywordMatches(text, THREAT_KEYWORDS);
  const harassmentAnalysis = countKeywordMatches(text, HARASSMENT_KEYWORDS);
  const manipulationAnalysis = countKeywordMatches(text, MANIPULATION_KEYWORDS);
  const extortionAnalysis = countKeywordMatches(text, EXTORTION_KEYWORDS);

  const categories = {
    threat: threatAnalysis.count,
    harassment: harassmentAnalysis.count,
    manipulation: manipulationAnalysis.count,
    extortion: extortionAnalysis.count,
  };

  // Calculate total score (0-100)
  const threatScore = Math.min(categories.threat * 25, 50);
  const harassmentScore = Math.min(categories.harassment * 10, 30);
  const manipulationScore = Math.min(categories.manipulation * 10, 20);
  const extortionScore = Math.min(categories.extortion * 30, 40);
  
  const score = Math.min(threatScore + harassmentScore + manipulationScore + extortionScore, 100);

  // Determine risk level
  let riskLevel: RiskLevel;
  if (score >= 60) {
    riskLevel = "high";
  } else if (score >= 30) {
    riskLevel = "medium";
  } else {
    riskLevel = "low";
  }

  // Get all matched keywords
  const allMatches = [
    ...threatAnalysis.matches,
    ...harassmentAnalysis.matches,
    ...manipulationAnalysis.matches,
    ...extortionAnalysis.matches,
  ];

  // Generate explanation
  let explanation = "";
  if (categories.threat > 0) {
    explanation += `Phát hiện từ ngữ đe dọa (${categories.threat} từ khớp). `;
  }
  if (categories.harassment > 0) {
    explanation += `Phát hiện ngôn ngữ quấy rối/lăng mạ (${categories.harassment} từ khớp). `;
  }
  if (categories.manipulation > 0) {
    explanation += `Có dấu hiệu thao túng tâm lý (${categories.manipulation} từ khớp). `;
  }
  if (categories.extortion > 0) {
    explanation += `Có dấu hiệu tống tiền (${categories.extortion} từ khớp). `;
  }
  if (allMatches.length === 0) {
    explanation = "Không phát hiện nội dung bạo lực hoặc quấy rối rõ ràng trong văn bản này.";
  }

  // Generate suggestions based on risk level and categories
  const suggestions: string[] = [];
  
  if (categories.threat > 0) {
    suggestions.push("Lưu lại tất cả bằng chứng và báo cáo cho cơ quan chức năng");
    suggestions.push("Liên hệ đường dây nóng hỗ trợ tâm lý");
  }
  if (categories.harassment > 0) {
    suggestions.push("Chặn người gửi nội dung quấy rối");
    suggestions.push("Báo cáo nội dung trên nền tảng mạng xã hội");
  }
  if (categories.manipulation > 0) {
    suggestions.push("Không thực hiện yêu cầu của người lạ");
    suggestions.push("Chia sẻ với người thân hoặc tổ chức hỗ trợ");
  }
  if (categories.extortion > 0) {
    suggestions.push("Không chuyển tiền hoặc làm theo yêu cầu");
    suggestions.push("Lưu bằng chứng và báo cảnh sát");
    suggestions.push("Liên hệ Tổ chức bảo vệ trẻ em");
  }
  
  if (suggestions.length === 0) {
    suggestions.push("Tiếp tục theo dõi nếu có thêm tin nhắn");
    suggestions.push("Chia sẻ với người thân để được hỗ trợ tinh thần");
  }

  return {
    riskLevel,
    score,
    matchedKeywords: [...new Set(allMatches)],
    categories,
    explanation: explanation.trim(),
    suggestions: [...new Set(suggestions)],
  };
}

export async function analyzeContent(content: string): Promise<AnalysisResult> {
  // Simulate network delay for realistic UX
  await new Promise((resolve) => setTimeout(resolve, 1500));
  return analyzeText(content);
}

export type { AnalysisResult };
