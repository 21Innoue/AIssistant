import { BadgeIcon, ClockIcon, TargetIcon } from "./progress-icons";
import type { ProgressStat } from "./progress-types";

type ProgressStatCardProps = {
  stat: ProgressStat;
};

function StatIcon({ icon }: Pick<ProgressStat, "icon">) {
  const className = "h-5 w-5";

  if (icon === "hours") {
    return <ClockIcon className={className} />;
  }

  if (icon === "tasks") {
    return <TargetIcon className={className} />;
  }

  return <BadgeIcon className={className} />;
}

export function ProgressStatCard({ stat }: ProgressStatCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600">
          <StatIcon icon={stat.icon} />
        </div>

        <div>
          <h2 className="text-lg font-medium text-slate-600">{stat.title}</h2>
          <p className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-[2rem]">
            {stat.value}
          </p>
          <p className="mt-1 text-sm text-slate-400">{stat.subtitle}</p>
        </div>
      </div>
    </article>
  );
}
