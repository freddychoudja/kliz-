/* A port of kliz.normalize_url() and IndexNow's clean-URL check. */

export type Checked =
  | { error: string }
  | { error?: undefined; normalized: string; host: string; origin: string; hadFragment: boolean; hasQuery: boolean };

export function checkUrl(raw: string): Checked {
  const value = raw.trim();
  if (!value) return { error: "url must be a non-empty string" };

  const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(value)?.[1]?.toLowerCase();
  if (scheme !== "http" && scheme !== "https") {
    return { error: "url must use the http or https scheme" };
  }

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return { error: "url must include a hostname" };
  }
  if (!url.hostname) return { error: "url must include a hostname" };
  if (url.username || url.password) return { error: "url must not contain credentials" };

  const hadFragment = url.hash.length > 1;
  url.hostname = url.hostname.replace(/\.+$/, "");
  url.hash = "";
  return {
    normalized: url.href,
    host: url.hostname,
    origin: url.origin,
    hadFragment,
    hasQuery: url.search.length > 1,
  };
}

export function requestBody(result: { host: string; origin: string; normalized: string }) {
  return JSON.stringify(
    {
      host: result.host,
      key: "your-indexnow-key",
      keyLocation: `${result.origin}/your-indexnow-key.txt`,
      urlList: [result.normalized],
    },
    null,
    2,
  ).replace(/\[\n\s+("[^"]*")\n\s+\]/, "[$1]");
}
