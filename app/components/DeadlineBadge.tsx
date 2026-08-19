type Props = {
  wlDate: string | null;
  publicMintDate: string | null;
  now: Date;
};

function formatCountdown(target: Date, now: Date) {
  const diffMs = target.getTime() - now.getTime();
  const past = diffMs < 0;
  const abs = Math.abs(diffMs);

  const days = Math.floor(abs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((abs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((abs / (1000 * 60)) % 60);

  let text: string;
  if (days > 0) text = `${days}d ${hours}h`;
  else if (hours > 0) text = `${hours}h ${minutes}m`;
  else text = `${minutes}m`;

  return past ? `${text} ago` : `in ${text}`;
}

export default function DeadlineBadge({ wlDate, publicMintDate, now }: Props) {
  // pick the nearer upcoming date; if both are past, use the latest one
  const candidates = [wlDate, publicMintDate]
    .filter((d): d is string => !!d)
    .map((d) => new Date(d));

  if (candidates.length === 0) return null;

  const upcoming = candidates
    .filter((d) => d.getTime() >= now.getTime())
    .sort((a, b) => a.getTime() - b.getTime())[0];

  const target = upcoming ?? candidates.sort((a, b) => b.getTime() - a.getTime())[0];
  const diffHours = (target.getTime() - now.getTime()) / (1000 * 60 * 60);

  let colorClasses =
    "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 ring-1 ring-inset ring-slate-200 dark:ring-slate-700";
  let dotColor = "bg-slate-400";
  if (target.getTime() < now.getTime()) {
    colorClasses =
      "bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 ring-1 ring-inset ring-slate-200 dark:ring-slate-700";
    dotColor = "bg-slate-400";
  } else if (diffHours < 24) {
    colorClasses =
      "bg-rose-50 dark:bg-rose-500/10 text-rose-700 dark:text-rose-300 ring-1 ring-inset ring-rose-200 dark:ring-rose-500/30";
    dotColor = "bg-rose-500 animate-pulse";
  } else if (diffHours < 72) {
    colorClasses =
      "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300 ring-1 ring-inset ring-amber-200 dark:ring-amber-500/30";
    dotColor = "bg-amber-500";
  } else {
    colorClasses =
      "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 ring-1 ring-inset ring-emerald-200 dark:ring-emerald-500/30";
    dotColor = "bg-emerald-500";
  }

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap ${colorClasses}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${dotColor}`} />
      {formatCountdown(target, now)}
    </span>
  );
}
