export type ChatMessage = {
  id: string;
  role: "assistant" | "user";
  content: string;
};

export type ChatQuickAction = {
  id: string;
  label: string;
  prompt: string;
  icon: "study-plan" | "quiz" | "explain";
};
