"use client";

import { AssistantRuntimeProvider } from "@assistant-ui/react";
import { useAISDKRuntime } from "@assistant-ui/react-ai-sdk";
import { useChat } from "ai/react";

export function MyRuntimeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const chat = useChat({
    api: "/api/chat",
  });

  const runtime = useAISDKRuntime(chat as any);

  return (
    <AssistantRuntimeProvider runtime={runtime}>
      {children}
    </AssistantRuntimeProvider>
  );
}
