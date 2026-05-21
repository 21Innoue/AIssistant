const ROUTE_BY_TAB_ID = {
  dashboard: "/dashboard",
  chat: "/chat",
  tasks: "/task",
  progress: "/progress",
} as const;

export function getDashboardTabRoute(tabId: string): string | undefined {
  if (tabId in ROUTE_BY_TAB_ID) {
    return ROUTE_BY_TAB_ID[tabId as keyof typeof ROUTE_BY_TAB_ID];
  }

  return undefined;
}
