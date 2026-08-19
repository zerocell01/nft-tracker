"use client";

import { useState } from "react";
import { twitterAvatarUrl } from "@/lib/avatar";

export default function ProjectAvatar({
  name,
  xUrl,
}: {
  name: string;
  xUrl: string | null;
}) {
  const [failed, setFailed] = useState(false);
  const avatarUrl = twitterAvatarUrl(xUrl);
  const initial = name.trim().charAt(0).toUpperCase() || "?";

  if (!avatarUrl || failed) {
    return (
      <div className="h-9 w-9 shrink-0 rounded-full bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 flex items-center justify-center text-sm font-semibold">
        {initial}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- avatar is a proxied external URL, not a build-time asset
    <img
      src={avatarUrl}
      alt=""
      onError={() => setFailed(true)}
      className="h-9 w-9 shrink-0 rounded-full object-cover bg-slate-100 dark:bg-slate-800"
    />
  );
}
