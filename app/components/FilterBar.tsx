"use client";

import { ProjectStatus, STATUSES, STATUS_LABELS, STATUS_STYLES } from "@/lib/types";
import { TIMEZONE_OPTIONS } from "@/lib/timezones";

type Props = {
  search: string;
  onSearchChange: (v: string) => void;
  statusFilter: ProjectStatus | "ALL";
  onStatusFilterChange: (v: ProjectStatus | "ALL") => void;
  timezone: string;
  onTimezoneChange: (v: string) => void;
};

export default function FilterBar({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  timezone,
  onTimezoneChange,
}: Props) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative w-full sm:w-64">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-slate-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
        </svg>
        <input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search projects..."
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 pl-9 pr-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
        />
      </div>
      <div className="flex flex-wrap gap-1.5">
        <button
          onClick={() => onStatusFilterChange("ALL")}
          className={`rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset transition-colors ${
            statusFilter === "ALL"
              ? "bg-indigo-600 text-white ring-indigo-600"
              : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 ring-slate-200 dark:ring-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700"
          }`}
        >
          All
        </button>
        {STATUSES.map((s) => (
          <button
            key={s}
            onClick={() => onStatusFilterChange(s)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              statusFilter === s
                ? "bg-indigo-600 text-white ring-1 ring-inset ring-indigo-600"
                : `${STATUS_STYLES[s]} hover:brightness-95`
            }`}
          >
            {STATUS_LABELS[s]}
          </button>
        ))}
      </div>

      <select
        value={timezone}
        onChange={(e) => onTimezoneChange(e.target.value)}
        className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 sm:ml-auto"
      >
        {TIMEZONE_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
