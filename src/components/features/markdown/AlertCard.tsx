"use client"

import { memo } from "react"
import { cn } from "@/lib/utils"
import {
  CheckCircle,
  AlertTriangle,
  AlertCircle,
  Lightbulb,
} from "lucide-react"

// ============================================
// ALERT CARD TYPES & CONFIG
// ============================================

export type AlertType = "success" | "warning" | "danger" | "info"

export const ALERT_CONFIG = {
  success: {
    emoji: "✅",
    icon: CheckCircle,
    className: "border-risk-safe/30 bg-risk-safe/8 text-risk-safe",
  },
  warning: {
    emoji: "⚠️",
    icon: AlertTriangle,
    className: "border-risk-caution/40 bg-risk-caution/8 text-risk-caution",
  },
  danger: {
    emoji: "🔴",
    icon: AlertCircle,
    className: "border-risk-danger/40 bg-risk-danger/8 text-risk-danger",
  },
  info: {
    emoji: "💡",
    icon: Lightbulb,
    className: "border-primary/40 bg-primary/8 text-primary",
  },
} as const

// ============================================
// DETECTION HELPERS
// ============================================

export function detectAlertType(text: string): AlertType | null {
  const trimmed = text.trim()
  for (const [type, config] of Object.entries(ALERT_CONFIG)) {
    if (trimmed.startsWith(config.emoji)) {
      return type as AlertType
    }
  }
  return null
}

export function isAlertLine(text: string): boolean {
  return detectAlertType(text) !== null
}

// ============================================
// MARKDOWN PREPROCESSOR
// ============================================

// Patterns for emoji-prefixed content - Updated to capture multiline content
const ALERT_PATTERNS = [
  { 
    emoji: "✅", 
    type: "success", 
    regex: /^✅\s+(.+?)(?=\n\n|^\s*[⚠️🔴💡]|$)/gs 
  },
  { 
    emoji: "⚠️", 
    type: "warning", 
    regex: /^⚠️\s+(.+?)(?=\n\n|^\s*[✅🔴💡]|$)/gs 
  },
  { 
    emoji: "🔴", 
    type: "danger", 
    regex: /^🔴\s+(.+?)(?=\n\n|^\s*[✅⚠️💡]|$)/gs 
  },
  { 
    emoji: "💡", 
    type: "info", 
    regex: /^💡\s+(.+?)(?=\n\n|^\s*[✅⚠️🔴]|$)/gs 
  },
]

/**
 * Preprocess markdown to convert emoji-prefixed paragraphs into
 * custom syntax that react-markdown can render as AlertCards.
 * Handles both multi-line and single-line bullet formats.
 */
export function preprocessMarkdown(content: string): string {
  let result = content

  for (const { emoji, type, regex } of ALERT_PATTERNS) {
    result = result.replace(regex, (_, alertContent) => {
      let trimmed = alertContent.trim()
      
      // Remove surrounding quotes if present
      trimmed = trimmed.replace(/^[""](.+)[""]$/s, '$1')
      
      // Pattern 1: Inline bullets with • separator
      // "✅ Title: • Item1 — detail • Item2 — detail"
      if (trimmed.includes('•')) {
        const lines = trimmed.split(/\s*[•]\s*/)
        let title = lines[0]
        // Remove emoji from title if present
        title = title.replace(/^[✅⚠️🔴💡]\s*/, '')
        // Remove trailing colon/spaces from title
        title = title.replace(/:\s*$/, '').trim()
        
        const items = lines.slice(1).map(item => {
          // Split by em-dash or dash to separate item from detail
          const parts = item.split(/\s*[—–-]\s*/)
          const mainItem = parts[0].trim()
          const detail = parts.slice(1).join(' — ').trim()
          
          if (detail) {
            return `- ${mainItem} — ${detail}`
          }
          return `- ${mainItem}`
        }).filter(Boolean)
        
        const markdownList = items.join('\n')
        return `<alert-card type="${type}">${title}\n\n${markdownList}</alert-card>`
      }
      
      // Pattern 2: Already proper markdown bullet list
      // Convert • bullets to - bullets
      const converted = trimmed.replace(/([^\n])\s*[•·]\s+/g, '$1\n- ')
      return `<alert-card type="${type}">${converted}</alert-card>`
    })
  }

  return result
}

// ============================================
// ALERT CARD COMPONENT
// ============================================

interface AlertCardProps {
  type?: AlertType
  children?: React.ReactNode
  className?: string
}

export const AlertCard = memo(function AlertCard({
  type = "info",
  children,
  className,
}: AlertCardProps) {
  const config = ALERT_CONFIG[type]
  const Icon = config.icon

  return (
    <div
      data-alert-type={type}
      className={cn(
        "my-3 rounded-lg border px-4 py-3",
        "flex items-start gap-3",
        "transition-colors duration-200",
        config.className,
        className
      )}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <div className="min-w-0 flex-1 text-sm leading-relaxed">{children}</div>
    </div>
  )
})
