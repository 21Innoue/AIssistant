import { TrendUpIcon } from "@/app/dashboard/_components/dashboard-icons";

import { getChartMaxValue } from "./progress-data";
import type { WeeklyStudyHoursItem } from "./progress-types";

type StudyHoursChartProps = {
  data: WeeklyStudyHoursItem[];
};

export function StudyHoursChart({ data }: StudyHoursChartProps) {
  const maxYValue = getChartMaxValue(data);
  const tickStep = 2;
  const ticks: number[] = [];

  for (let value = maxYValue; value >= 0; value -= tickStep) {
    ticks.push(value);
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="flex items-center gap-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-[2rem]">
        <TrendUpIcon className="h-5 w-5 text-blue-600" />
        Study Hours This Week
      </h2>

      <div className="mt-8 grid grid-cols-[2rem_1fr] gap-4 sm:grid-cols-[2.5rem_1fr]">
        <div className="flex h-72 flex-col justify-between pb-8 text-sm text-slate-400">
          {ticks.map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>

        <div className="relative h-72 border-b border-slate-200">
          {ticks
            .filter((tick) => tick !== 0)
            .map((tick) => (
              <span
                key={tick}
                className="pointer-events-none absolute inset-x-0 border-t border-slate-100"
                style={{ bottom: `${(tick / maxYValue) * 100}%` }}
              />
            ))}

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 pb-2 sm:gap-4">
            {data.map((item) => (
              <div key={item.day} className="flex min-w-0 flex-1 flex-col items-center gap-3">
                <div
                  className="w-8 rounded-md bg-blue-500 shadow-[0_8px_18px_rgba(59,130,246,0.28)] sm:w-10"
                  style={{ height: `${Math.max((item.hours / maxYValue) * 100, 5)}%` }}
                  aria-hidden="true"
                />
                <span className="text-sm text-slate-500">{item.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
