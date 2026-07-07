import axios from "axios";
import { systemPrompt } from "../prompts/systemPrompt";

const API_URL = import.meta.env.VITE_API_URL || "https://api.xah.io/v1/chat/completions";
const API_KEY = import.meta.env.VITE_API_KEY;
const MEODDL = import.meta.env.VITE_LLM_MODEL || "nhatnam201104/MiniMax-M2.7";

export type ContentPart =
  | { type: "text"; text: string }
  | { type: "image_url"; image_url: { url: string; detail?: "low" | "high" | "auto" } };

export interface LLMMessage {
  role: "system" | "user" | "assistant";
  content: string | ContentPart[];
  name?: string;
}

export interface ChatCompletionResponse {
  content: string;
  raw?: unknown;
}

export function stripThinkingBlocks(content: string): string {
  // Strip <|think|>...<|/think|> and <think>...</think>
  let clean = content
    .replace(/<\|think\|>[\s\S]*?<\|\/think\|>/gi, "")
    .replace(/<think>[\s\S]*?<\/think>/gi, "");

  // Strip unclosed <|think|> or <think> at the end of stream
  const thinkIndex1 = clean.indexOf("<|think|>");
  if (thinkIndex1 !== -1) {
    clean = clean.substring(0, thinkIndex1);
  }
  const thinkIndex2 = clean.indexOf("<think>");
  if (thinkIndex2 !== -1) {
    clean = clean.substring(0, thinkIndex2);
  }
  return clean.trim();
}

export async function sendChatCompletion(
  messages: LLMMessage[],
  temperature: number = 0.7
): Promise<ChatCompletionResponse> {
  if (!API_KEY) {
    throw new Error("API key not configured. Please set VITE_API_KEY in .env");
  }

  try {
    const response = await axios.post(
      API_URL,
      {
        model: MEODDL,
        messages: messages,
        temperature: temperature,
        stream: true,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_KEY}`,
        },
      }
    );

    let content = "";
    if (typeof response.data === "string") {
      const lines = response.data.trim().split("\n");
      let combined = "";
      for (const line of lines) {
        if (!line.trim()) continue;
        try {
          const parsed = JSON.parse(line);
          const text = parsed.choices?.[0]?.message?.content || parsed.message?.content || "";
          combined += text;
        } catch {
          // ignore parsing errors of individual lines
        }
      }
      content = combined;
    } else {
      content = response.data?.choices?.[0]?.message?.content || response.data?.message?.content;
    }

    if (!content) {
      console.log("Invalid response format data:", response.data);
      throw new Error("Invalid response format from API");
    }

    return {
      content: stripThinkingBlocks(content),
      raw: response.data,
    };
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      const data = error.response?.data;

      if (status === 401) {
        throw new Error("Authentication failed. Please check your API+yb");
      }
      if (status === 429) {
        throw new Error("Too many requests. Please wait a moment and try again.");
      }
      if (status === 400) {
        throw new Error(`Bad request: ${JSON.stringify(data)}`);
      }
      throw new Error(`API Error (${status}): ${error.message}`);
    }
    throw error instanceof Error ? error : new Error("Unknown error occurred");
  }
}

export interface StreamCallback {
  onChunk: (text: string) => void;
  onFinish: (fullText: string) => void;
  onError: (error: Error) => void;
}

export async function streamChatCompletion(
  messages: LLMMessage[],
  callback: StreamCallback,
  temperature: number = 0.7,
  signal?: AbortSignal
): Promise<void> {
  if (!API_KEY) {
    callback.onError(new Error("API key not configured. Please set VITE_API_KEY in .env"));
    return;
  }

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: MEODDL,
        messages: messages,
        temperature: temperature,
        stream: true,
      }),
      signal,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API Error (${response.status}): ${errorText}`);
    }

    if (!response.body) {
      throw new Error("No response body received");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const text = decoder.decode(value, { stream: true });
      const lines = (buffer + text).split("\n");
      buffer = lines.pop() || "";

      for (const line of lines) {
        if (!line.trim()) continue;

        let rawJson = line.trim();
        if (rawJson.startsWith("data: ")) {
          rawJson = rawJson.slice(6).trim();
        }
        if (rawJson === "[DONE]") continue;

        try {
          const parsed = JSON.parse(rawJson);
          const delta = parsed.choices?.[0]?.delta?.content || parsed.message?.content;
          if (delta) {
            callback.onChunk(delta);
          }
        } catch {
          // ignore parsing error for partial chunks
        }
      }
    }

    // Process leftover buffer
    if (buffer.trim()) {
      let rawJson = buffer.trim();
      if (rawJson.startsWith("data: ")) {
        rawJson = rawJson.slice(6).trim();
      }
      if (rawJson !== "[DONE]") {
        try {
          const parsed = JSON.parse(rawJson);
          const delta = parsed.choices?.[0]?.delta?.content || parsed.message?.content;
          if (delta) {
            callback.onChunk(delta);
          }
        } catch {
          // ignore parsing error
        }
      }
    }

    callback.onFinish("");
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      // Abort is a normal request cancellation, do not trigger error
      return;
    }
    callback.onError(error instanceof Error ? error : new Error("Unknown error occurred"));
  }
}

export { systemPrompt };

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      resolve(result.split(",")[1]);
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsDataURL(file);
  });
}