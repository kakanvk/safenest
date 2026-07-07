"use client"

import { memo, type ReactNode, type ComponentPropsWithoutRef } from "react"
import { cn } from "@/lib/utils"
import { AlertCard, type AlertType } from "./AlertCard"

// ============================================
// CUSTOM ELEMENTS (from preprocessed markdown)
// ============================================

interface AlertCardWrapperProps extends ComponentPropsWithoutRef<"div"> {
  "data-alert-type"?: AlertType
  children?: ReactNode
}

// Custom element for preprocessed alert cards
const AlertCardWrapper = memo(function AlertCardWrapper({
  "data-alert-type": alertType,
  children,
  className,
  ...props
}: AlertCardWrapperProps) {
  if (!alertType) return <div className={className}>{children}</div>

  return (
    <AlertCard type={alertType} className={className} {...props}>
      {children}
    </AlertCard>
  )
})

// ============================================
// PARAGRAPH - Normal paragraphs only (alerts handled separately)
// ============================================

interface ParagraphProps extends ComponentPropsWithoutRef<"p"> {
  children?: ReactNode
}

const Paragraph = memo(function Paragraph({
  children,
  className,
  ...props
}: ParagraphProps) {
  return (
    <p className={cn("mb-3 last:mb-0 leading-relaxed", className)} {...props}>
      {children}
    </p>
  )
})

// ============================================
// HEADING COMPONENTS
// ============================================

const headingStyles = {
  1: "text-xl font-bold mb-4 mt-6",
  2: "text-lg font-semibold mb-3 mt-5",
  3: "text-base font-semibold mb-2 mt-4",
  4: "text-sm font-semibold mb-2 mt-3",
  5: "text-xs font-semibold mb-1 mt-2 uppercase tracking-wide",
  6: "text-xs font-medium mb-1 mt-2 uppercase",
} as const

const Heading1 = memo(function Heading1({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"h1">) {
  return (
    <h1 className={cn(headingStyles[1], "text-foreground", className)} {...props}>
      {children}
    </h1>
  )
})

const Heading2 = memo(function Heading2({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"h2">) {
  return (
    <h2 className={cn(headingStyles[2], "text-foreground", className)} {...props}>
      {children}
    </h2>
  )
})

const Heading3 = memo(function Heading3({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"h3">) {
  return (
    <h3 className={cn(headingStyles[3], "text-foreground", className)} {...props}>
      {children}
    </h3>
  )
})

const Heading4 = memo(function Heading4({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"h4">) {
  return (
    <h4 className={cn(headingStyles[4], "text-foreground", className)} {...props}>
      {children}
    </h4>
  )
})

const Heading5 = memo(function Heading5({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"h5">) {
  return (
    <h5 className={cn(headingStyles[5], "text-foreground", className)} {...props}>
      {children}
    </h5>
  )
})

const Heading6 = memo(function Heading6({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"h6">) {
  return (
    <h6 className={cn(headingStyles[6], "text-foreground", className)} {...props}>
      {children}
    </h6>
  )
})

// ============================================
// TEXT FORMATTING
// ============================================

const Strong = memo(function Strong({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"strong">) {
  return (
    <strong className={cn("font-semibold text-foreground", className)} {...props}>
      {children}
    </strong>
  )
})

const Emphasis = memo(function Emphasis({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"em">) {
  return (
    <em className={cn("italic text-muted-foreground", className)} {...props}>
      {children}
    </em>
  )
})

// ============================================
// LIST COMPONENTS
// ============================================

const UnorderedList = memo(function UnorderedList({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"ul">) {
  return (
    <ul className={cn("my-3 ml-10 space-y-1.5 list-disc", className)} {...props}>
      {children}
    </ul>
  )
})

const OrderedList = memo(function OrderedList({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"ol">) {
  return (
    <ol className={cn("my-3 ml-7 space-y-1.5 list-decimal", className)} {...props}>
      {children}
    </ol>
  )
})

const ListItem = memo(function ListItem({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"li">) {
  return (
    <li
      className={cn("leading-relaxed marker:text-primary/60", className)}
      {...props}
    >
      {children}
    </li>
  )
})

// ============================================
// QUOTE & DIVIDER
// ============================================

const Blockquote = memo(function Blockquote({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"blockquote">) {
  return (
    <blockquote
      className={cn(
        "my-3 border-l-2 border-primary/40 pl-4",
        "text-sm text-muted-foreground italic",
        "bg-primary/5 rounded-r-lg py-2 pr-3",
        className
      )}
      {...props}
    >
      {children}
    </blockquote>
  )
})

const HorizontalRule = memo(function HorizontalRule({
  className,
  ...props
}: ComponentPropsWithoutRef<"hr">) {
  return (
    <hr
      className={cn(
        "my-5 border-none",
        "h-px bg-gradient-to-r",
        "from-transparent via-border/60 to-transparent",
        className
      )}
      {...props}
    />
  )
})

// ============================================
// CODE COMPONENTS
// ============================================

const InlineCode = memo(function InlineCode({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"code">) {
  // Check if this is inside a pre element (code block) or standalone
  const isInline = !className?.includes("language-")

  if (!isInline) {
    return (
      <code className={className} {...props}>
        {children}
      </code>
    )
  }

  return (
    <code
      className={cn(
        "rounded bg-muted/80 px-1.5 py-0.5",
        "font-mono text-[0.8125em]",
        "text-primary",
        className
      )}
      {...props}
    >
      {children}
    </code>
  )
})

const CodeBlock = memo(function CodeBlock({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"pre">) {
  return (
    <div className={cn("my-3 overflow-hidden rounded-lg", className)}>
      <div className="overflow-x-auto">
        <pre
          className={cn(
            "bg-muted/95 px-4 py-3",
            "font-mono text-[0.8125em] leading-relaxed",
            "text-foreground",
            "border border-border/50"
          )}
          {...props}
        >
          {children}
        </pre>
      </div>
    </div>
  )
})

// ============================================
// LINK
// ============================================

const Link = memo(function Link({
  children,
  className,
  ...props
}: ComponentPropsWithoutRef<"a">) {
  return (
    <a
      className={cn(
        "text-primary underline underline-offset-2",
        "hover:text-primary/80 transition-colors",
        "focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2",
        className
      )}
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    >
      {children}
    </a>
  )
})

// ============================================
// EXPORT COMPONENTS MAP
// ============================================

export const markdownComponents = {
  // Custom element for alert cards
  div: AlertCardWrapper,

  // Standard markdown elements
  p: Paragraph,
  h1: Heading1,
  h2: Heading2,
  h3: Heading3,
  h4: Heading4,
  h5: Heading5,
  h6: Heading6,
  strong: Strong,
  em: Emphasis,
  ul: UnorderedList,
  ol: OrderedList,
  li: ListItem,
  blockquote: Blockquote,
  hr: HorizontalRule,
  code: InlineCode,
  pre: CodeBlock,
  a: Link,
}
