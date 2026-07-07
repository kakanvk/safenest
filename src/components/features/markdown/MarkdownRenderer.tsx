"use client"

import { memo, useMemo } from "react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { markdownComponents } from "./MarkdownComponents"
import { preprocessMarkdown } from "./AlertCard"
import { cn } from "@/lib/utils"

interface MarkdownRendererProps {
  content: string
  className?: string
  disableStreaming?: boolean
}

export const MarkdownRenderer = memo(function MarkdownRenderer({
  content,
  className,
  disableStreaming = false,
}: MarkdownRendererProps) {
  // Preprocess markdown to handle emoji-prefixed content
  const processedContent = useMemo(() => {
    if (!content) return ""

    if (disableStreaming) {
      return preprocessMarkdown(content)
    }

    // For streaming, handle incomplete markdown gracefully
    let processed = preprocessMarkdown(content)

    // Close unclosed code blocks at end of content
    const openCodeBlocks = (processed.match(/```/g) || []).length
    if (openCodeBlocks % 2 === 1) {
      processed += "\n```"
    }

    return processed
  }, [content, disableStreaming])

  return (
    <div
      className={cn(
        // Base typography
        "text-[15px] leading-[1.7]",
        "[&>*:first-child]:mt-0",
        "[&>*:last-child]:mb-0",

        // Alert cards
        "[&_[data-alert-type]]:my-3 [&_[data-alert-type]]:rounded-lg [&_[data-alert-type]]:border [&_[data-alert-type]]:px-4 [&_[data-alert-type]]:py-3",
        "[&_[data-alert-type='success']]:border-risk-safe/30 [&_[data-alert-type='success']]:bg-risk-safe/8",
        "[&_[data-alert-type='warning']]:border-risk-caution/40 [&_[data-alert-type='warning']]:bg-risk-caution/8",
        "[&_[data-alert-type='danger']]:border-risk-danger/40 [&_[data-alert-type='danger']]:bg-risk-danger/8",
        "[&_[data-alert-type='info']]:border-primary/40 [&_[data-alert-type='info']]:bg-primary/8",

        // Headings
        "[&_h1]:text-xl [&_h1]:font-bold [&_h1]:mb-4 [&_h1]:mt-6 [&_h1]:text-foreground",
        "[&_h2]:text-lg [&_h2]:font-semibold [&_h2]:mb-3 [&_h2]:mt-5 [&_h2]:text-foreground",
        "[&_h3]:text-base [&_h3]:font-semibold [&_h3]:mb-2 [&_h3]:mt-4 [&_h3]:text-foreground",
        "[&_h4]:text-sm [&_h4]:font-semibold [&_h4]:mb-2 [&_h4]:mt-3 [&_h4]:text-foreground",
        "[&_h5]:text-xs [&_h5]:font-semibold [&_h5]:mb-1 [&_h5]:mt-2 [&_h5]:uppercase [&_h5]:tracking-wide [&_h5]:text-foreground",
        "[&_h6]:text-xs [&_h6]:font-medium [&_h6]:mb-1 [&_h6]:mt-2 [&_h6]:uppercase [&_h6]:text-foreground",

        // Paragraphs
        "[&_p]:mb-3 [&_p]:last:mb-0 [&_p]:leading-relaxed",

        // Lists
        "[&_ul]:my-3 [&_ul]:ml-10 [&_ul]:space-y-1.5",
        "[&_ol]:my-3 [&_ol]:ml-10 [&_ol]:space-y-1.5",
        "[&_li]:leading-relaxed [&_li]:marker:text-primary/60",

        // Strong & Emphasis
        "[&_strong]:font-semibold [&_strong]:text-foreground",
        "[&_em]:italic [&_em]:text-muted-foreground",

        // Inline code
        "[&_code:not(pre code)]:rounded [&_code:not(pre code)]:bg-muted/80",
        "[&_code:not(pre code)]:px-1.5 [&_code:not(pre code)]:py-0.5",
        "[&_code:not(pre code)]:font-mono [&_code:not(pre code)]:text-[0.8125em]",
        "[&_code:not(pre code)]:text-primary",

        // Blockquote
        "[&_blockquote]:my-3 [&_blockquote]:border-l-2 [&_blockquote]:border-primary/40",
        "[&_blockquote]:pl-4 [&_blockquote]:pr-3 [&_blockquote]:py-2",
        "[&_blockquote]:bg-primary/5 [&_blockquote]:rounded-r-lg",
        "[&_blockquote]:text-sm [&_blockquote]:text-muted-foreground [&_blockquote]:italic",

        // Horizontal rule
        "[&_hr]:my-5 [&_hr]:border-none [&_hr]:h-px",
        "[&_hr]:bg-gradient-to-r [&_hr]:from-transparent [&_hr]:via-border/60 [&_hr]:to-transparent",

        // Links
        "[&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2",
        "[&_a:hover]:text-primary/80 [&_a]:transition-colors",

        className
      )}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={markdownComponents}
      >
        {processedContent}
      </ReactMarkdown>
    </div>
  )
})

// Re-export for convenience
export { markdownComponents } from "./MarkdownComponents"
export { preprocessMarkdown, detectAlertType, ALERT_CONFIG } from "./AlertCard"
export type { AlertType } from "./AlertCard"
