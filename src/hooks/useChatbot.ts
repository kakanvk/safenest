import { useState, useCallback, useEffect, useRef } from "react";
import { streamChatCompletion, systemPrompt, stripThinkingBlocks, fileToBase64, type LLMMessage } from "@/services/llmApi";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
  attachments?: ChatAttachment[];
}

export interface ChatAttachment {
  name: string;
  type: string;
  dataUrl?: string;
}

const STORAGE_KEY = "safenest_chat_messages";
const MAX_CONTEXT_MESSAGES = 12;

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content: "Xin chào! Mình là trợ lý của SafeNest. Bạn đang gặp chuyện gì vậy? Mình có thể lắng nghe và hỗ trợ bạn. Nếu bạn cảm thấy không an toàn, đừng quên nút Thoát nhanh ở góc phải màn hình nhé.",
  timestamp: new Date(),
};

const QUICK_REPLIES = [
  { id: "scared", label: "Tôi cảm thấy sợ hãi" },
  { id: "angry", label: "Tôi rất tức giận" },
  { id: "lonely", label: "Tôi cảm thấy cô đơn" },
  { id: "need_help", label: "Tôi cần hỗ trợ ngay" },
  { id: "breathing", label: "Tôi muốn bài tập thở" },
  { id: "dont_know", label: "Tôi không biết phải làm gì" },
];

function loadMessages(): ChatMessage[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Filter out messages with attachments — blob URLs are invalid after reload
      const filtered = parsed.filter(
        (msg: ChatMessage) => (msg.attachments?.length ?? 0) === 0
      );
      return filtered.map((msg: ChatMessage) => ({
        ...msg,
        timestamp: new Date(msg.timestamp),
      }));
    }
  } catch {
    console.warn("Failed to load chat messages from localStorage");
  }
  return [WELCOME_MESSAGE];
}

function saveMessages(messages: ChatMessage[]): void {
  try {
    const serializable = messages.map((msg) => ({
      ...msg,
      // Strip dataUrl — blob URLs are invalid after page reload anyway.
      // Messages with attachments are excluded to avoid showing broken file icons.
      attachments: msg.attachments?.map(({ name, type }) => ({ name, type })),
      _hasAttachments: (msg.attachments?.length ?? 0) > 0,
    }));
    // Filter out messages with attachments — they can't be meaningfully restored
    const storable = serializable.filter((msg) => !msg._hasAttachments).map((msg) => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { _hasAttachments, ...rest } = msg;
      return rest;
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(storable));
  } catch {
    console.warn("Failed to save chat messages to localStorage");
  }
}

function buildContext(messages: ChatMessage[]): LLMMessage[] {
  const recentMessages = messages.slice(-MAX_CONTEXT_MESSAGES);

  const context: LLMMessage[] = [
    { role: "system", content: systemPrompt },
    ...recentMessages.map((msg) => ({
      role: msg.role as "user" | "assistant",
      content: msg.content,
    })),
  ];

  return context;
}

export function useChatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>(loadMessages);
  const [isTyping, setIsTyping] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  // Save messages to localStorage whenever they change
  useEffect(() => {
    saveMessages(messages);
  }, [messages]);

  const sendMessage = useCallback(async (content: string, attachments: File[] = []) => {
    if (!content.trim() && attachments.length === 0) return;
    if (isTyping) return;

    // Cancel any pending request
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    setError(null);

    const imageAttachments = attachments.filter((f) => f.type.startsWith("image/"));

    // Build attachment data for UI display
    const chatAttachments: ChatAttachment[] = attachments.map((file) => ({
      name: file.name,
      type: file.type,
      dataUrl: file.type.startsWith("image/") ? URL.createObjectURL(file) : undefined,
    }));

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: content.trim(),
      timestamp: new Date(),
      attachments: chatAttachments.length > 0 ? chatAttachments : undefined,
    };

    const assistantMessageId = crypto.randomUUID();
    const assistantMessage: ChatMessage = {
      id: assistantMessageId,
      role: "assistant",
      content: "",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setIsTyping(true);
    setIsThinking(true);

    // Build context with recent messages
    const context = buildContext([...messages, userMessage]);

    // Append current user message with image parts
    if (imageAttachments.length > 0) {
      const imageParts = await Promise.all(
        imageAttachments.map(async (file) => {
          const b64 = await fileToBase64(file);
          const mimeType = file.type || "image/jpeg";
          return {
            type: "image_url" as const,
            image_url: { url: `data:${mimeType};base64,${b64}` },
          };
        })
      );
      const userPart: LLMMessage = {
        role: "user",
        content: [
          ...(content.trim() ? [{ type: "text" as const, text: content.trim() }] : []),
          ...imageParts,
        ],
      };
      context.push(userPart);
    }

    try {
      const controller = new AbortController();
      abortControllerRef.current = controller;

      let accumulatedContent = "";

      await streamChatCompletion(
        context,
        {
          onChunk: (chunk) => {
            accumulatedContent += chunk;

            // Check if thinking is active
            const hasThinkTag = accumulatedContent.includes("<think>") || accumulatedContent.includes("<|think|>");
            const hasEndThinkTag = accumulatedContent.includes("</think>") || accumulatedContent.includes("<|/think|>");
            const cleanContent = stripThinkingBlocks(accumulatedContent);

            const currentlyThinking = hasThinkTag ? !hasEndThinkTag : cleanContent.length === 0;
            setIsThinking(currentlyThinking);

            setMessages((prev) =>
              prev.map((msg) =>
                msg.id === assistantMessageId
                  ? { ...msg, content: cleanContent }
                  : msg
              )
            );
          },
          onFinish: () => {
            setIsTyping(false);
            setIsThinking(false);
            abortControllerRef.current = null;
          },
          onError: (err) => {
            throw err;
          },
        },
        0.7,
        controller.signal
      );
    } catch (err) {
      if (err instanceof Error) {
        if (err.name === "AbortError") {
          return;
        }
        setError(err.message);
      } else {
        setError("Đã xảy ra lỗi không xác định");
      }

      // Update the placeholder with error text
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMessageId
            ? {
              ...msg,
              content: "Xin lỗi bạn, mình đang gặp chút trục trặc. Bạn có thể thử lại sau được không?",
            }
            : msg
        )
      );
    } finally {
      setIsTyping(false);
      setIsThinking(false);
      abortControllerRef.current = null;
    }
  }, [messages, isTyping]);

  const sendQuickReply = useCallback((replyId: string) => {
    const quickReply = QUICK_REPLIES.find((r) => r.id === replyId);
    if (quickReply) {
      sendMessage(quickReply.label);
    }
  }, [sendMessage]);

  const clearChat = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setMessages([WELCOME_MESSAGE]);
    setError(null);
    setIsThinking(false);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  return {
    messages,
    isTyping,
    isThinking,
    error,
    quickReplies: QUICK_REPLIES,
    sendMessage,
    sendQuickReply,
    clearChat,
  };
}
