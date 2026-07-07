"use client"

import { useRef, useEffect, useState, memo, useCallback } from "react"
import { useChatbot } from "@/hooks/useChatbot"
import { MarkdownRenderer } from "./markdown/MarkdownRenderer"
import { Button } from "@/components/ui/button"
import {
  Send,
  Sparkles,
  Bot,
  Loader2,
  Paperclip,
  X,
  FileText,
  ImageIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { ImageViewer } from "@/components/shared/ImageViewer"

// ============================================
// THINKING INDICATOR
// ============================================

const ThinkingIndicator = memo(function ThinkingIndicator() {
  return (
    <div className="flex gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary/80 to-primary text-primary-foreground shadow-sm">
        <Bot className="h-4 w-4" />
      </div>
      <div className="rounded-2xl rounded-tl-sm bg-muted/80 px-4 py-3 shadow-sm">
        <div className="flex items-center gap-1.5">
          <span
            className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary/40"
            style={{ animationDelay: "0ms" }}
          />
          <span
            className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary/50"
            style={{ animationDelay: "200ms" }}
          />
          <span
            className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary/60"
            style={{ animationDelay: "400ms" }}
          />
        </div>
      </div>
    </div>
  )
})

// ============================================
// MESSAGE BUBBLE
// ============================================

interface MessageBubbleProps {
  content: string
  isStreaming?: boolean
}

const MessageBubble = memo(function MessageBubble({
  content,
  isStreaming = false,
}: MessageBubbleProps) {
  return (
    <div
      className={cn(
        "max-w-[85%] rounded-2xl px-4 py-3 shadow-sm",
        "bg-muted/80 text-foreground"
      )}
    >
      <MarkdownRenderer content={content} disableStreaming={!isStreaming} />
    </div>
  )
})

// ============================================
// CHATBOT COMPONENT
// ============================================

export function Chatbot() {
  const {
    messages,
    isTyping,
    isThinking,
    quickReplies,
    sendMessage,
    sendQuickReply,
    error,
  } = useChatbot()
  const [input, setInput] = useState("")
  const [attachments, setAttachments] = useState<File[]>([])
  const [imagePreviews, setImagePreviews] = useState<Record<number, string>>({})
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Image viewer state
  const [viewerSrc, setViewerSrc] = useState<string | null>(null)
  const [viewerAlt, setViewerAlt] = useState<string>("")
  const [viewerIndex, setViewerIndex] = useState<number>(-1)

  // Collect all visible images from messages for navigation
  const allMessageImages = messages.flatMap((msg, mi) =>
    (msg.attachments || [])
      .filter((a) => a.type.startsWith("image/") && a.dataUrl)
      .map((a, ai) => ({
        src: a.dataUrl!,
        name: a.name,
        msgIndex: mi,
        attIndex: ai,
      }))
  )

  const openViewer = (src: string, alt: string, index: number) => {
    setViewerSrc(src)
    setViewerAlt(alt)
    setViewerIndex(index)
  }

  const closeViewer = () => {
    setViewerSrc(null)
    setViewerIndex(-1)
  }

  const viewerImageCount = allMessageImages.length

  // Paste handler — support pasting images directly from clipboard
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = Array.from(e.clipboardData?.items ?? [])
      const imageItems = items.filter((item) => item.type.startsWith("image/"))
      if (imageItems.length === 0) return

      e.preventDefault()
      const newFiles: File[] = []
      const newPreviews: Record<number, string> = {}
      imageItems.forEach((item, i) => {
        const file = item.getAsFile()
        if (file) {
          const index = attachments.length + i
          newFiles.push(file)
          newPreviews[index] = URL.createObjectURL(file)
        }
      })
      if (newFiles.length > 0) {
        setAttachments((prev) => [...prev, ...newFiles])
        setImagePreviews((prev) => ({ ...prev, ...newPreviews }))
      }
    }
    document.addEventListener("paste", handlePaste)
    return () => document.removeEventListener("paste", handlePaste)
  }, [attachments.length])

  // Auto-scroll to bottom
  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping, scrollToBottom])

  // Auto-resize textarea - manipulates DOM directly to avoid re-render jank
  const adjustTextareaHeight = useCallback(() => {
    const textarea = inputRef.current
    if (!textarea) return
    textarea.style.height = "auto"
    const newHeight = Math.min(textarea.scrollHeight, 200)
    textarea.style.height = `${newHeight}px`
  }, [])

  useEffect(() => {
    adjustTextareaHeight()
  }, [input, adjustTextareaHeight])

  // Submit handler
  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      if (input.trim()) {
        sendMessage(input, attachments)
        setInput("")
        setAttachments([])
        setImagePreviews({})
        if (inputRef.current) {
          inputRef.current.style.height = "auto"
        }
      }
    },
    [input, attachments.length, sendMessage]
  )

  // File input handler
  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = Array.from(e.target.files || [])
      if (files.length > 0) {
        const newPreviews: Record<number, string> = {}
        files.forEach((file, i) => {
          if (file.type.startsWith("image/")) {
            newPreviews[attachments.length + i] = URL.createObjectURL(file)
          }
        })
        setAttachments((prev) => [...prev, ...files])
        setImagePreviews((prev) => ({ ...prev, ...newPreviews }))
      }
      if (fileInputRef.current) {
        fileInputRef.current.value = ""
      }
    },
    [attachments.length]
  )

  // Remove attachment
  const removeAttachment = useCallback((index: number) => {
    setImagePreviews((prev) => {
      const updated = { ...prev }
      if (updated[index]) {
        URL.revokeObjectURL(updated[index])
        delete updated[index]
      }
      return updated
    })
    setAttachments((prev) => prev.filter((_, i) => i !== index))
  }, [])

  // Keyboard handler
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault()
        handleSubmit(e as unknown as React.FormEvent)
      }
    },
    [handleSubmit]
  )

  return (
    <section id="chat" className="flex h-full w-full flex-col">
      {/* Error Banner */}
      {error && (
        <div className="shrink-0 border-b border-destructive/20 bg-destructive/10 px-4 py-2">
          <p className="mx-auto max-w-4xl text-center text-xs text-destructive">
            {error}
          </p>
        </div>
      )}

      {/* Messages Area - Scrollable */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="mx-auto flex max-w-4xl flex-col space-y-4">
          {/* Empty State */}
          {messages.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 rounded-full bg-primary/10 p-4">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <p className="text-lg font-medium">Xin chào!</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Tôi có thể giúp gì cho bạn hôm nay?
              </p>
            </div>
          )}

          {/* Messages */}
          {messages.map((message) => {
            if (message.role === "assistant" && !message.content.trim()) {
              return null
            }

            const isStreaming =
              message.role === "assistant" &&
              messages[messages.length - 1]?.id === message.id &&
              isTyping

            return (
              <div
                key={message.id}
                className={cn(
                  "flex gap-3",
                  message.role === "user" && "flex-row-reverse"
                )}
              >
                {/* Avatar — hidden on mobile */}
                <div
                  className={cn(
                    "hidden h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-medium shadow-sm sm:flex",
                    message.role === "assistant"
                      ? "bg-gradient-to-br from-primary/80 to-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {message.role === "assistant" ? (
                    <Bot className="h-4 w-4" />
                  ) : (
                    "B"
                  )}
                </div>

                {/* Message Content */}
                {message.role === "assistant" ? (
                  <MessageBubble
                    content={message.content}
                    isStreaming={isStreaming}
                  />
                ) : (
                  <div className="flex max-w-[85%] flex-col gap-2">
                    {/* Attachment previews above the bubble */}
                    {message.attachments && message.attachments.length > 0 && (
                      <div className="flex flex-wrap justify-end gap-2">
                        {message.attachments.map((att, i) =>
                          att.type.startsWith("image/") && att.dataUrl ? (
                            <img
                              key={i}
                              src={att.dataUrl}
                              alt={att.name}
                              className="h-12 w-12 shrink-0 cursor-zoom-in rounded-md object-cover"
                              onClick={() => {
                                const idx = allMessageImages.findIndex(
                                  (img) => img.src === att.dataUrl
                                )
                                openViewer(att.dataUrl!, att.name, idx)
                              }}
                            />
                          ) : (
                            <div
                              key={i}
                              className="flex h-12 items-center gap-1.5 rounded-md bg-white/20 px-2 text-[10px] text-white"
                            >
                              {att.type.startsWith("image/") ? (
                                <ImageIcon className="h-8 w-8 shrink-0 text-white/50" />
                              ) : (
                                <FileText className="h-8 w-8 shrink-0 text-white/70" />
                              )}
                              <div className="flex min-w-0 flex-col justify-center">
                                <span className="max-w-[80px] truncate font-medium">
                                  {att.name}
                                </span>
                                <span className="text-[9px] text-white/60 uppercase">
                                  {att.name.split(".").pop()}
                                </span>
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    )}
                    {/* Text bubble */}
                    <div
                      className={cn(
                        "rounded-2xl rounded-tr-sm px-4 py-3 shadow-sm",
                        "bg-primary text-primary-foreground"
                      )}
                    >
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">
                        {message.content}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )
          })}

          {/* Thinking Indicator */}
          {isThinking && <ThinkingIndicator />}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Quick Replies */}
      {messages.length <= 2 && quickReplies.length > 0 && (
        <div className="shrink-0 border-t border-border/50 bg-card px-4 py-2">
          <div className="mx-auto max-w-4xl">
            <p className="mb-2 px-1 text-xs text-muted-foreground">
              Chọn để bắt đầu:
            </p>
            <div className="flex flex-wrap gap-2">
              {quickReplies.map((reply) => (
                <Button
                  key={reply.id}
                  variant="outline"
                  size="sm"
                  className="h-7 text-xs"
                  onClick={() => sendQuickReply(reply.id)}
                >
                  {reply.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Input Area */}
      <div className="sticky bottom-0 shrink-0 border-t border-border/50 bg-card p-4">
        <div className="mx-auto max-w-4xl">
          {/* Attachment Preview */}
          {attachments.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-2">
              {attachments.map((file, index) =>
                file.type.startsWith("image/") ? (
                  <div
                    key={index}
                    className="relative size-12 shrink-0 overflow-hidden rounded-md"
                  >
                    <img
                      src={imagePreviews[index]}
                      alt={file.name}
                      className="absolute inset-0 size-full cursor-zoom-in object-cover"
                      onClick={() =>
                        openViewer(imagePreviews[index], file.name, -1)
                      }
                    />
                    <button
                      type="button"
                      onClick={() => removeAttachment(index)}
                      className="absolute top-0.5 right-0.5 flex size-4 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
                    >
                      <X className="h-2.5 w-2.5" />
                    </button>
                  </div>
                ) : (
                  <div
                    key={index}
                    className="flex h-12 items-center gap-2 rounded-md bg-muted px-2 text-xs text-muted-foreground"
                  >
                    <FileText className="h-8 w-8 shrink-0 text-primary" />
                    <div className="flex min-w-0 flex-1 flex-col justify-center">
                      <span className="truncate font-medium text-foreground">
                        {file.name}
                      </span>
                      <span className="text-[10px] text-muted-foreground uppercase">
                        {file.name.split(".").pop()}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeAttachment(index)}
                      className="flex size-5 shrink-0 items-center justify-center rounded-full hover:bg-muted-foreground/20"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                )
              )}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex gap-2">
            {/* Upload Button */}
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="h-[44px] w-[44px] shrink-0"
              onClick={() => fileInputRef.current?.click()}
              title="Đính kèm file"
            >
              <Paperclip className="h-4 w-4" />
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,.pdf,.doc,.docx,.txt"
              multiple
              className="hidden"
              onChange={handleFileChange}
            />

            {/* Auto-resize Textarea */}
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => {
                setInput(e.target.value)
              }}
              onKeyDown={handleKeyDown}
              placeholder="Nhập tin nhắn..."
              className={cn(
                "min-h-[44px] flex-1 rounded-lg border border-input bg-background px-4 py-2",
                "text-sm placeholder:text-muted-foreground",
                "focus:border-ring focus:ring-2 focus:ring-ring/50 focus:outline-none",
                "resize-none overflow-y-auto",
                "scrollbar-thin scrollbar-thumb-muted-foreground/30 scrollbar-track-transparent"
              )}
            />
            <Button
              type="submit"
              size="icon"
              className="h-[44px] w-[44px] shrink-0"
              disabled={!input.trim() || isTyping}
            >
              {isTyping ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
            </Button>
          </form>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Nhấn Enter để gửi, Shift+Enter để xuống dòng
          </p>
        </div>
      </div>

      {/* Image Viewer Lightbox */}
      {viewerSrc && (
        <ImageViewer
          src={viewerSrc}
          alt={viewerAlt}
          onClose={closeViewer}
          onPrev={
            viewerIndex > 0
              ? () => {
                  const prev = allMessageImages[viewerIndex - 1]
                  setViewerSrc(prev.src)
                  setViewerAlt(prev.name)
                  setViewerIndex(viewerIndex - 1)
                }
              : undefined
          }
          onNext={
            viewerIndex < viewerImageCount - 1
              ? () => {
                  const next = allMessageImages[viewerIndex + 1]
                  setViewerSrc(next.src)
                  setViewerAlt(next.name)
                  setViewerIndex(viewerIndex + 1)
                }
              : undefined
          }
          hasPrev={viewerIndex > 0}
          hasNext={viewerIndex < viewerImageCount - 1}
        />
      )}
    </section>
  )
}
