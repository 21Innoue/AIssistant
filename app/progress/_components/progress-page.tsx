"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { DASHBOARD_TABS } from "@/app/dashboard/_components/dashboard-data";
import { DashboardHeader } from "@/app/dashboard/_components/dashboard-header";
import { getDashboardTabRoute } from "@/app/dashboard/_components/dashboard-routing";

import { PROGRESS_STATS, WEEKLY_STUDY_HOURS } from "./progress-data";
import { ProgressStatCard } from "./progress-stat-card";
import { StudyHoursChart } from "./study-hours-chart";

export function ProgressPage() {
  const router = useRouter();
  const [activeTabId, setActiveTabId] = useState("progress");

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

  return (
    <div className="min-h-screen bg-[#f4f6fb] text-slate-900">
      <DashboardHeader
        tabs={DASHBOARD_TABS}
        activeTabId={activeTabId}
        onTabChange={handleTabChange}
      />

      <main className="mx-auto w-full max-w-[1400px] space-y-6 px-4 py-8 sm:px-8">
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PROGRESS_STATS.map((stat) => (
            <ProgressStatCard key={stat.id} stat={stat} />
          ))}
        </section>

        <StudyHoursChart data={WEEKLY_STUDY_HOURS} />
      </main>
    </div>
  );
}
