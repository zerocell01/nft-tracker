const X_HOSTNAMES = new Set(["twitter.com", "www.twitter.com", "x.com", "www.x.com"]);
const RESERVED_PATHS = new Set([
  "home",
  "explore",
  "notifications",
  "messages",
  "i",
  "search",
  "settings",
]);

export function extractTwitterHandle(xUrl: string | null): string | null {
  if (!xUrl) return null;
  try {
    const url = new URL(xUrl);
    if (!X_HOSTNAMES.has(url.hostname)) return null;

    const handle = url.pathname.split("/").filter(Boolean)[0];
    if (!handle || RESERVED_PATHS.has(handle.toLowerCase())) return null;

    return handle;
  } catch {
    return null;
  }
}

export function twitterAvatarUrl(xUrl: string | null): string | null {
  const handle = extractTwitterHandle(xUrl);
  return handle ? `https://unavatar.io/twitter/${handle}` : null;
}
