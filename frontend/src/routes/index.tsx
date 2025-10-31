"use client";

import { createFileRoute } from "@tanstack/react-router";
import { AppLayout } from "@/components/app-layout";
import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputBody,
  type PromptInputMessage,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputFooter,
} from "@/components/ai-elements/prompt-input";
import { Response } from "@/components/ai-elements/response";
import { Loader } from "@/components/ai-elements/loader";
import { Action, Actions } from "@/components/ai-elements/actions";
import { useChat } from "@ai-sdk/react";
import { useState, Fragment } from "react";
import {
  RefreshCcwIcon,
  CopyIcon,
  ThumbsUpIcon,
  ThumbsDownIcon,
  MessageSquareIcon,
} from "lucide-react";
import { DefaultChatTransport } from "ai";

export const Route = createFileRoute("/")({ component: HomePage });

function HomePage() {
  const [text, setText] = useState<string>("");
  const { messages, status, sendMessage, regenerate } = useChat({
    transport: new DefaultChatTransport({
      api: "http://localhost:8000/chat",
    }),
  });

  const handleSubmit = (message: PromptInputMessage) => {
    const hasText = Boolean(message.text);

    if (!hasText) {
      return;
    }

    sendMessage({
      text: message.text ?? "",
    });
    setText("");
  };

  return (
    <AppLayout breadcrumbs={[{ label: "Home", href: "/" }, { label: "Chat" }]}>
      <div className="flex flex-1 flex-col h-[calc(100vh-4rem)]">
        <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full">
          <Conversation className="flex-1">
            <ConversationContent className="p-4">
              {messages.length === 0 && (
                <ConversationEmptyState>
                  <MessageSquareIcon className="size-12 text-muted-foreground" />
                  <h3 className="text-lg font-semibold mt-4">
                    Start a conversation
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    Send a message to begin chatting with AI
                  </p>
                </ConversationEmptyState>
              )}
              {messages.map((message, messageIndex) => {
                const content = message.parts
                  .filter((part) => part.type === "text")
                  .map((part) => (part as any).text)
                  .join("");

                return (
                  <Fragment key={message.id}>
                    <Message from={message.role} className="group">
                      <MessageContent>
                        <Response>{content}</Response>
                      </MessageContent>
                    </Message>
                    {message.role === "assistant" &&
                      messageIndex === messages.length - 1 && (
                        <Actions className="mt-2">
                          <Action onClick={() => regenerate()} label="Retry">
                            <RefreshCcwIcon className="size-3" />
                          </Action>
                          <Action
                            onClick={() =>
                              navigator.clipboard.writeText(content)
                            }
                            label="Copy"
                          >
                            <CopyIcon className="size-3" />
                          </Action>
                          <Action
                            onClick={() =>
                              console.log("Liked message:", message.id)
                            }
                            label="Like"
                          >
                            <ThumbsUpIcon className="size-3" />
                          </Action>
                          <Action
                            onClick={() =>
                              console.log("Disliked message:", message.id)
                            }
                            label="Dislike"
                          >
                            <ThumbsDownIcon className="size-3" />
                          </Action>
                        </Actions>
                      )}
                  </Fragment>
                );
              })}
              {status === "submitted" && <Loader />}
            </ConversationContent>
            <ConversationScrollButton />
          </Conversation>

          <div className="sticky bottom-0 bg-background border-t p-4">
            <PromptInput onSubmit={handleSubmit}>
              <PromptInputBody>
                <PromptInputTextarea
                  onChange={(e) => setText(e.target.value)}
                  value={text}
                  placeholder="Ask me anything..."
                />
              </PromptInputBody>
              <PromptInputFooter>
                <PromptInputSubmit
                  status={status === "streaming" ? "streaming" : "ready"}
                  disabled={!text.trim()}
                />
              </PromptInputFooter>
            </PromptInput>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
