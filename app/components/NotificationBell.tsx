"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Project } from "@/lib/types";

type NotificationItem = {
  projectId: string;
  name: string;
  label: "WL" | "Public";
  date: Date;
  group: "missed" | "live" | "soon";
};

const LIVE_GRACE_HOURS = 2;
const SOON_WINDOW_HOURS = 24;

function formatRelative(date: Date, now: Date) {
  const diffMs = date.getTime() - now.getTime();
  const past = diffMs < 0;
  const abs = Math.abs(diffMs);
  const days = Math.floor(abs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((abs / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((abs / (1000 * 60)) % 60);

  let text: string;
  if (days > 0) text = `${days}h ${hours}j`;
  else if (hours > 0) text = `${hours}j ${minutes}m`;
  else text = `${minutes}m`;

  return past ? `${text} lalu` : `${text} lagi`;
}

function buildNotifications(projects: Project[], now: Date): NotificationItem[] {
  const items: NotificationItem[] = [];

  for (const p of projects) {
    if (p.status === "SKIP") continue;

    const check = (date: string | null, label: "WL" | "Public") => {
      if (!date) return;
      const d = new Date(date);
      const diffHours = (d.getTime() - now.getTime()) / (1000 * 60 * 60);

      if (diffHours < -LIVE_GRACE_HOURS) {
        if (p.status !== "MINTED") {
          items.push({ projectId: p.id, name: p.name, label, date: d, group: "missed" });
        }
      } else if (diffHours <= 0) {
        items.push({ projectId: p.id, name: p.name, label, date: d, group: "live" });
      } else if (diffHours <= SOON_WINDOW_HOURS) {
        items.push({ projectId: p.id, name: p.name, label, date: d, group: "soon" });
      }
    };

    check(p.wlDate, "WL");
    check(p.publicMintDate, "Public");
  }

  return items.sort((a, b) => a.date.getTime() - b.date.getTime());
}

const GROUP_META = {
  missed: { title: "Terlewat", dot: "bg-slate-400", text: "text-slate-500 dark:text-slate-400" },
  live: { title: "Baru dibuka", dot: "bg-emerald-500", text: "text-emerald-700 dark:text-emerald-400" },
  soon: { title: "Segera", dot: "bg-amber-500", text: "text-amber-700 dark:text-amber-400" },
} as const;

export default function NotificationBell({ projects, now }: { projects: Project[]; now: Date }) {
  const [open, setOpen] = useState(false);
  const [permission, setPermission] = useState<NotificationPermission | "unsupported">("default");
  const ref = useRef<HTMLDivElement>(null);
  const notifiedKeysRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser Notification API state on mount
    setPermission(typeof Notification === "undefined" ? "unsupported" : Notification.permission);
  }, []);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const items = useMemo(() => buildNotifications(projects, now), [projects, now]);
  const grouped = useMemo(() => {
    return {
      missed: items.filter((i) => i.group === "missed"),
      live: items.filter((i) => i.group === "live"),
      soon: items.filter((i) => i.group === "soon"),
    };
  }, [items]);

  const urgentCount = grouped.live.length + grouped.soon.length;

  useEffect(() => {
    if (permission !== "granted") return;

    for (const item of [...grouped.live, ...grouped.soon]) {
      const key = `${item.projectId}-${item.label}-${item.date.toISOString()}-${item.group}`;
      if (notifiedKeysRef.current.has(key)) continue;
      notifiedKeysRef.current.add(key);

      const title = item.group === "live" ? `🚀 ${item.name} mint is live!` : `⏰ ${item.name} mint soon`;
      const body =
        item.group === "live"
          ? `${item.label} mint just opened.`
          : `${item.label} mint in ${formatRelative(item.date, now)}.`;

      new Notification(title, { body, tag: key });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- notifiedKeysRef intentionally excluded, it's a mutable ref not reactive state
  }, [grouped.live, grouped.soon, permission]);

  async function requestPermission() {
    if (typeof Notification === "undefined") return;
    const result = await Notification.requestPermission();
    setPermission(result);
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="relative rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
        aria-label="Notifications"
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
          />
        </svg>
        {items.length > 0 && (
          <span
            className={`absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold text-white ${
              urgentCount > 0 ? "bg-rose-500" : "bg-slate-400"
            }`}
          >
            {items.length}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-80 max-h-96 overflow-y-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg z-50">
          {permission === "default" && (
            <button
              onClick={requestPermission}
              className="w-full text-left px-4 py-2.5 text-xs font-medium text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 transition-colors border-b border-slate-100 dark:border-slate-800"
            >
              🔔 Aktifkan notifikasi browser
            </button>
          )}
          {permission === "denied" && (
            <p className="px-4 py-2.5 text-xs text-slate-400 dark:text-slate-500 border-b border-slate-100 dark:border-slate-800">
              Notifikasi browser diblokir. Aktifkan lewat pengaturan situs di browser kamu.
            </p>
          )}

          {items.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 p-4">Tidak ada notifikasi saat ini.</p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {(["live", "soon", "missed"] as const).map((group) =>
                grouped[group].length > 0 ? (
                  <div key={group} className="p-3">
                    <div className={`flex items-center gap-1.5 text-xs font-semibold mb-2 ${GROUP_META[group].text}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${GROUP_META[group].dot}`} />
                      {GROUP_META[group].title}
                    </div>
                    <ul className="space-y-2">
                      {grouped[group].map((item, idx) => (
                        <li key={`${item.projectId}-${item.label}-${idx}`} className="text-sm">
                          <p className="font-medium text-slate-800 dark:text-slate-100 truncate">{item.name}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {item.label} mint · {formatRelative(item.date, now)}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
