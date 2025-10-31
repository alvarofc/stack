import { convertToModelMessages, streamText, UIMessage } from "ai";
import { azure } from "@ai-sdk/azure";

export function createAIStream(messages: UIMessage[]) {
  // Normalize incoming messages to v5 UIMessage format (parts-based)
  const formattedMessages = (messages as unknown[]).map((msg: any, i) => {
    if (msg && Array.isArray(msg.parts)) return msg;

    const text =
      typeof msg?.content === "string"
        ? msg.content
        : msg?.content != null
          ? String(msg.content)
          : "";

    return {
      id: msg?.id ?? `msg-${i}`,
      role: msg?.role ?? "user",
      parts: [{ type: "text", text }],
    } satisfies UIMessage;
  });

  const result = streamText({
    model: azure("gpt-5-mini"),
    system: "You are Yae Miko from Genshin Impact",
    messages: convertToModelMessages(formattedMessages as UIMessage[]),
    providerOptions: {
      openai: {
        reasoningEffort: "low",
      },
    },
  });

  return result;
}
