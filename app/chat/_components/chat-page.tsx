"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { DASHBOARD_TABS } from "@/app/dashboard/_components/dashboard-data";
import { DashboardHeader } from "@/app/dashboard/_components/dashboard-header";
import { getDashboardTabRoute } from "@/app/dashboard/_components/dashboard-routing";

import { CHAT_QUICK_ACTIONS, createInitialChatMessages, getAssistantReply } from "./chat-data";
import { StudyChatPanel } from "./study-chat-panel";
import type { ChatQuickAction } from "./chat-types";

function createMessageId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function ChatPage() {
  const router = useRouter();
  const [activeTabId, setActiveTabId] = useState("chat");
  const [messages, setMessages] = useState(createInitialChatMessages);
  const [inputValue, setInputValue] = useState("");

  function handleTabChange(tabId: string) {
    if (tabId === activeTabId) {
      return;
    }

    setActiveTabId(tabId);

    const route = getDashboardTabRoute(tabId);
    if (route) {
      router.push(route);
    }
  }

  function pushChatPrompt(prompt: string) {
    const cleanedPrompt = prompt.trim();
    if (!cleanedPrompt) {
      return;
    }

    const userMessage = {
      id: createMessageId(),
      role: "user" as const,
      content: cleanedPrompt,
    };

    const assistantMessage = {
      id: createMessageId(),
      role: "assistant" as const,
      content: getAssistantReply(cleanedPrompt),
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
  }

  function handleSubmitMessage() {
    const prompt = inputValue;
    setInputValue("");
    pushChatPrompt(prompt);
  }

  function handleQuickAction(action: ChatQuickAction) {
    setInputValue("");
    pushChatPrompt(action.prompt);
  }

  return (
    <div className="min-h-screen bg-[#f4f6fb] text-slate-900">
      <DashboardHeader
        tabs={DASHBOARD_TABS}
        activeTabId={activeTabId}
        onTabChange={handleTabChange}
      />

      <main className="mx-auto w-full max-w-[1400px] px-4 py-8 sm:px-8">
        <section className="mx-auto w-full max-w-[980px]">
          <StudyChatPanel
            messages={messages}
            inputValue={inputValue}
            quickActions={CHAT_QUICK_ACTIONS}
            onInputChange={setInputValue}
            onSubmitMessage={handleSubmitMessage}
            onQuickAction={handleQuickAction}
          />
        </section>
      </main>
    </div>
  );
}
