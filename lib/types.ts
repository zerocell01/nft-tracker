export type MintType = "FREE" | "PAID" | "WHITELIST_ONLY";
export type ProjectStatus = "WATCHING" | "WL_SECURED" | "MINTED" | "SKIP";

export type Project = {
  id: string;
  name: string;
  websiteUrl: string | null;
  xUrl: string | null;
  discordUrl: string | null;
  telegramUrl: string | null;
  notes: string | null;
  mintType: MintType;
  status: ProjectStatus;
  wlDate: string | null;
  publicMintDate: string | null;
  mintPrice: string | null;
  totalSupply: string | null;
  chain: string | null;
  wlReminderH1Sent: boolean;
  wlReminderLiveSent: boolean;
  publicReminderH1Sent: boolean;
  publicReminderLiveSent: boolean;
  createdAt: string;
  updatedAt: string;
};

export const MINT_TYPES: MintType[] = ["FREE", "PAID", "WHITELIST_ONLY"];
export const STATUSES: ProjectStatus[] = ["WATCHING", "WL_SECURED", "MINTED", "SKIP"];
export const CHAINS = ["Robinhood", "ETH", "Base", "BSC", "Solana"] as const;

export const CHAIN_ICONS: Record<string, string> = {
  Robinhood: "🪶",
  ETH: "🔷",
  Base: "🔵",
  BSC: "🟡",
  Solana: "🟣",
};

export const STATUS_LABELS: Record<ProjectStatus, string> = {
  WATCHING: "Watching",
  WL_SECURED: "WL Secured",
  MINTED: "Minted",
  SKIP: "Skip",
};

export const MINT_TYPE_LABELS: Record<MintType, string> = {
  FREE: "Free",
  PAID: "Paid",
  WHITELIST_ONLY: "WL Only",
};

export const STATUS_STYLES: Record<ProjectStatus, string> = {
  WATCHING:
    "bg-sky-50 dark:bg-sky-500/10 text-sky-700 dark:text-sky-300 ring-1 ring-inset ring-sky-200 dark:ring-sky-500/30",
  WL_SECURED:
    "bg-violet-50 dark:bg-violet-500/10 text-violet-700 dark:text-violet-300 ring-1 ring-inset ring-violet-200 dark:ring-violet-500/30",
  MINTED:
    "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 ring-1 ring-inset ring-emerald-200 dark:ring-emerald-500/30",
  SKIP:
    "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 ring-1 ring-inset ring-slate-200 dark:ring-slate-700",
};

export const MINT_TYPE_STYLES: Record<MintType, string> = {
  FREE: "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 ring-1 ring-inset ring-emerald-200 dark:ring-emerald-500/30",
  PAID: "bg-amber-50 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300 ring-1 ring-inset ring-amber-200 dark:ring-amber-500/30",
  WHITELIST_ONLY:
    "bg-fuchsia-50 dark:bg-fuchsia-500/10 text-fuchsia-700 dark:text-fuchsia-300 ring-1 ring-inset ring-fuchsia-200 dark:ring-fuchsia-500/30",
};

export const CHAIN_STYLES: Record<string, string> = {
  Robinhood:
    "bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-300 ring-1 ring-inset ring-green-200 dark:ring-green-500/30",
  ETH: "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 ring-1 ring-inset ring-indigo-200 dark:ring-indigo-500/30",
  Base: "bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300 ring-1 ring-inset ring-blue-200 dark:ring-blue-500/30",
  BSC: "bg-yellow-50 dark:bg-yellow-500/10 text-yellow-800 dark:text-yellow-300 ring-1 ring-inset ring-yellow-200 dark:ring-yellow-500/30",
  Solana:
    "bg-teal-50 dark:bg-teal-500/10 text-teal-700 dark:text-teal-300 ring-1 ring-inset ring-teal-200 dark:ring-teal-500/30",
};
export const CHAIN_STYLE_FALLBACK =
  "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 ring-1 ring-inset ring-slate-200 dark:ring-slate-700";
