export type ProgressStat = {
  id: string;
  title: string;
  value: string;
  subtitle: string;
  icon: "hours" | "tasks" | "streak";
};

export type WeeklyStudyHoursItem = {
  day: string;
  hours: number;
};
