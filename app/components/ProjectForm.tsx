"use client";

import { useState } from "react";
import {
  Project,
  MintType,
  ProjectStatus,
  MINT_TYPES,
  STATUSES,
  CHAINS,
  CHAIN_ICONS,
  MINT_TYPE_LABELS,
  STATUS_LABELS,
} from "@/lib/types";
import {
  INPUT_TIMEZONES,
  zonedInputToUtcIso,
  utcIsoToZonedInput,
  formatInTimezone,
} from "@/lib/timezones";

type Props = {
  initial?: Project | null;
  onSubmit: (data: Partial<Project>) => Promise<void>;
  onCancel: () => void;
};

function TimezoneHint({ isoValue, zone }: { isoValue: string; zone: string }) {
  if (!isoValue) return null;
  const date = new Date(isoValue);
  if (Number.isNaN(date.getTime())) return null;
  if (zone === "WIB") return null; // already showing WIB in the picker itself

  return (
    <p className="mt-1 text-[11px] text-slate-400 dark:text-slate-500">
      = {formatInTimezone(date, "WIB")}
    </p>
  );
}

function DateTimezoneField({
  label,
  isoValue,
  onChange,
  zone,
  onZoneChange,
}: {
  label: string;
  isoValue: string;
  onChange: (iso: string) => void;
  zone: string;
  onZoneChange: (zone: string) => void;
}) {
  const inputValue = isoValue ? utcIsoToZonedInput(isoValue, zone) : "";

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">{label}</label>
        <select
          value={zone}
          onChange={(e) => onZoneChange(e.target.value)}
          className="rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-1.5 py-0.5 text-[11px] font-medium text-slate-600 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400"
        >
          {INPUT_TIMEZONES.map((o) => (
            <option key={o.value} value={o.value}>
              {o.value}
            </option>
          ))}
        </select>
      </div>
      <input
        type="datetime-local"
        value={inputValue}
        onChange={(e) => onChange(e.target.value ? zonedInputToUtcIso(e.target.value, zone) : "")}
        className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-colors"
      />
      <TimezoneHint isoValue={isoValue} zone={zone} />
    </div>
  );
}

export default function ProjectForm({ initial, onSubmit, onCancel }: Props) {
  const [name, setName] = useState(initial?.name ?? "");
  const [websiteUrl, setWebsiteUrl] = useState(initial?.websiteUrl ?? "");
  const [xUrl, setXUrl] = useState(initial?.xUrl ?? "");
  const [discordUrl, setDiscordUrl] = useState(initial?.discordUrl ?? "");
  const [telegramUrl, setTelegramUrl] = useState(initial?.telegramUrl ?? "");
  const [notes, setNotes] = useState(initial?.notes ?? "");
  const [mintType, setMintType] = useState<MintType>(initial?.mintType ?? "FREE");
  const [status, setStatus] = useState<ProjectStatus>(initial?.status ?? "WATCHING");
  const [wlDate, setWlDate] = useState(initial?.wlDate ?? "");
  const [wlZone, setWlZone] = useState("WIB");
  const [publicMintDate, setPublicMintDate] = useState(initial?.publicMintDate ?? "");
  const [publicZone, setPublicZone] = useState("WIB");
  const [mintPrice, setMintPrice] = useState(initial?.mintPrice ?? "");
  const [totalSupply, setTotalSupply] = useState(initial?.totalSupply ?? "");
  const [chain, setChain] = useState(initial?.chain ?? "");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    try {
      await onSubmit({
        name: name.trim(),
        websiteUrl: websiteUrl.trim() || null,
        xUrl: xUrl.trim() || null,
        discordUrl: discordUrl.trim() || null,
        telegramUrl: telegramUrl.trim() || null,
        notes: notes.trim() || null,
        mintType,
        status,
        wlDate: wlDate || null,
        publicMintDate: publicMintDate || null,
        mintPrice: mintPrice.trim() || null,
        totalSupply: totalSupply.trim() || null,
        chain: chain.trim() || null,
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div>
        <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Name *</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-colors"
          placeholder="Project name"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Website</label>
          <input
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-colors"
            placeholder="https://"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">X / Twitter</label>
          <input
            value={xUrl}
            onChange={(e) => setXUrl(e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-colors"
            placeholder="https://x.com/..."
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Discord</label>
          <input
            value={discordUrl}
            onChange={(e) => setDiscordUrl(e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-colors"
            placeholder="https://discord.gg/..."
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Telegram</label>
          <input
            value={telegramUrl}
            onChange={(e) => setTelegramUrl(e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-colors"
            placeholder="https://t.me/..."
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Chain</label>
        <select
          value={chain}
          onChange={(e) => setChain(e.target.value)}
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-colors"
        >
          <option value="">Select chain...</option>
          {CHAINS.map((c) => (
            <option key={c} value={c}>
              {CHAIN_ICONS[c]} {c}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Mint Type</label>
          <select
            value={mintType}
            onChange={(e) => setMintType(e.target.value as MintType)}
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-colors"
          >
            {MINT_TYPES.map((t) => (
              <option key={t} value={t}>
                {MINT_TYPE_LABELS[t]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as ProjectStatus)}
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-colors"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <DateTimezoneField
          label="WL Date"
          isoValue={wlDate}
          onChange={setWlDate}
          zone={wlZone}
          onZoneChange={setWlZone}
        />
        <DateTimezoneField
          label="Public Mint Date"
          isoValue={publicMintDate}
          onChange={setPublicMintDate}
          zone={publicZone}
          onZoneChange={setPublicZone}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Mint Price</label>
          <input
            value={mintPrice}
            onChange={(e) => setMintPrice(e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-colors"
            placeholder="0.05 ETH"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Total Supply</label>
          <input
            value={totalSupply}
            onChange={(e) => setTotalSupply(e.target.value)}
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-colors"
            placeholder="10,000"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">Notes</label>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={3}
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-400 transition-colors"
          placeholder="Personal notes..."
        />
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 transition-colors shadow-sm shadow-indigo-200 dark:shadow-none disabled:opacity-50"
        >
          {saving ? "Saving..." : initial ? "Save Changes" : "Add Project"}
        </button>
      </div>
    </form>
  );
}
