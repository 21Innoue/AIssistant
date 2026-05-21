import type { ProgressStat, WeeklyStudyHoursItem } from "./progress-types";

export const PROGRESS_STATS: ProgressStat[] = [
  {
    id: "stat-hours",
    title: "Total Study Hours",
    value: "22.5h",
    subtitle: "+2.5h this week",
    icon: "hours",
  },
  {
    id: "stat-tasks",
    title: "Tasks Completed",
    value: "24",
    subtitle: "85% completion rate",
    icon: "tasks",
  },
  {
    id: "stat-streak",
    title: "Current Streak",
    value: "12 Days",
    subtitle: "Personal best: 14",
    icon: "streak",
  },
];

export const WEEKLY_STUDY_HOURS: WeeklyStudyHoursItem[] = [
  { day: "Mon", hours: 2.5 },
  { day: "Tue", hours: 3.8 },
  { day: "Wed", hours: 1.5 },
  { day: "Thu", hours: 4.2 },
  { day: "Fri", hours: 2.0 },
  { day: "Sat", hours: 5.5 },
  { day: "Sun", hours: 3.0 },
];

export function getChartMaxValue(data: WeeklyStudyHoursItem[]) {
  const maxHours = data.reduce((highest, item) => Math.max(highest, item.hours), 0);
  const roundedUpEven = Math.ceil(maxHours / 2) * 2;

  return Math.max(8, roundedUpEven);
}
