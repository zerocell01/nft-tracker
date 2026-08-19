import type { ComponentType } from "react";
import {
  Project,
  STATUS_LABELS,
  MINT_TYPE_LABELS,
  STATUS_STYLES,
  MINT_TYPE_STYLES,
  CHAIN_STYLES,
  CHAIN_STYLE_FALLBACK,
  CHAIN_ICONS,
} from "@/lib/types";
import { formatInTimezone } from "@/lib/timezones";
import DeadlineBadge from "./DeadlineBadge";
import ProjectAvatar from "./ProjectAvatar";
import { WebsiteIcon, XIcon, DiscordIcon, TelegramIcon } from "./icons";

type Props = {
  project: Project;
  timezone: string;
  now: Date;
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
};

function formatDate(d: string | null, timezone: string) {
  if (!d) return null;
  return formatInTimezone(new Date(d), timezone);
}

const LINKS: { key: keyof Project; label: string; Icon: ComponentType<{ className?: string }> }[] = [
  { key: "websiteUrl", label: "Website", Icon: WebsiteIcon },
  { key: "xUrl", label: "X", Icon: XIcon },
  { key: "discordUrl", label: "Discord", Icon: DiscordIcon },
  { key: "telegramUrl", label: "Telegram", Icon: TelegramIcon },
];

export default function ProjectCard({ project, timezone, now, onEdit, onDelete }: Props) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm hover:shadow-md dark:hover:shadow-none hover:border-slate-300 dark:hover:border-slate-700 transition-all flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <ProjectAvatar name={project.name} xUrl={project.xUrl} />
          <h3 className="font-semibold text-slate-900 dark:text-slate-100 truncate">{project.name}</h3>
        </div>
        <DeadlineBadge wlDate={project.wlDate} publicMintDate={project.publicMintDate} now={now} />
      </div>

      <div className="flex flex-wrap gap-1.5 text-xs">
        <span className={`rounded-full px-2.5 py-1 font-medium ${STATUS_STYLES[project.status]}`}>
          {STATUS_LABELS[project.status]}
        </span>
        <span className={`rounded-full px-2.5 py-1 font-medium ${MINT_TYPE_STYLES[project.mintType]}`}>
          {MINT_TYPE_LABELS[project.mintType]}
        </span>
        {project.chain && (
          <span
            className={`rounded-full px-2.5 py-1 font-medium ${
              CHAIN_STYLES[project.chain] ?? CHAIN_STYLE_FALLBACK
            }`}
          >
            {CHAIN_ICONS[project.chain] ?? ""} {project.chain}
          </span>
        )}
        {project.mintPrice && (
          <span className="rounded-full px-2.5 py-1 font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 ring-1 ring-inset ring-slate-200 dark:ring-slate-700">
            {project.mintPrice}
          </span>
        )}
        {project.totalSupply && (
          <span className="rounded-full px-2.5 py-1 font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 ring-1 ring-inset ring-slate-200 dark:ring-slate-700">
            Supply: {project.totalSupply}
          </span>
        )}
      </div>

      {(project.wlDate || project.publicMintDate) && (
        <div className="text-xs text-slate-500 dark:text-slate-400 space-y-0.5">
          {project.wlDate && <div>WL: {formatDate(project.wlDate, timezone)}</div>}
          {project.publicMintDate && (
            <div>Public: {formatDate(project.publicMintDate, timezone)}</div>
          )}
        </div>
      )}

      {project.notes && (
        <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-3">{project.notes}</p>
      )}

      <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400 mt-auto pt-3 border-t border-slate-100 dark:border-slate-800">
        {LINKS.filter(({ key }) => project[key]).map(({ key, label, Icon }) => (
          <a
            key={key}
            href={project[key] as string}
            target="_blank"
            rel="noopener noreferrer"
            title={label}
            aria-label={label}
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            <Icon className="h-4 w-4" />
          </a>
        ))}

        <div className="ml-auto flex gap-3">
          <button onClick={() => onEdit(project)} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
            Edit
          </button>
          <button onClick={() => onDelete(project.id)} className="hover:text-rose-600 dark:hover:text-rose-400 transition-colors">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
