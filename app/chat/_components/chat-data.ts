import type { ChatMessage, ChatQuickAction } from "./chat-types";

export const CHAT_QUICK_ACTIONS: ChatQuickAction[] = [
  {
    id: "quick-action-study-plan",
    label: "Generate Study Plan",
    prompt: "Create a focused study plan for my upcoming deadlines.",
    icon: "study-plan",
  },
  {
    id: "quick-action-quiz",
    label: "Create Quiz",
    prompt: "Create a short quiz from my current subjects and include an answer key.",
    icon: "quiz",
  },
  {
    id: "quick-action-explain",
    label: "Explain Lesson",
    prompt: "Explain today's lesson in simple terms with quick examples.",
    icon: "explain",
  },
];

export function createInitialChatMessages(): ChatMessage[] {
  return [
    {
      id: "message-1",
      role: "assistant",
      content: "Hi there! I am your AI Study Assistant. How can I help you focus today?",
    },
  ];
}

export function getAssistantReply(prompt: string): string {
  const normalized = prompt.toLowerCase();

  if (normalized.includes("study plan")) {
    return "Great call. Let's start with your nearest deadline, then split each subject into 25-minute focus blocks with short breaks in between.";
  }

  if (normalized.includes("quiz")) {
    return "Awesome. I can generate a quick 5-question practice quiz with mixed difficulty plus an answer key for self-checking.";
  }

  if (normalized.includes("explain")) {
    return "Absolutely. Share the topic and I will break it into simple steps, add one easy example, and give you a memory trick.";
  }

  return "I can help you make study plans, summarize lessons, build practice quizzes, and review your tasks. Tell me what you want to tackle next.";
}
