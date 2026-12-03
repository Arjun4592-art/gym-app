export type VideoLink = { kind: "youtube"; embedUrl: string } | { kind: "file"; url: string };

/** Understands a YouTube address (watch, share, shorts or embed) or a direct link to an mp4 or webm file. Anything else is refused. */
export function parseVideoLink(raw: string): VideoLink | null {
  let url: URL;
  try {
    url = new URL(raw.trim());
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;
  const host = url.hostname.replace(/^www\.|^m\./, "");
  let id: string | null = null;
  if (host === "youtu.be") id = url.pathname.slice(1);
  else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    if (url.pathname === "/watch") id = url.searchParams.get("v");
    else id = url.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]+)/)?.[1] ?? null;
  }
  if (id && /^[\w-]{11}$/.test(id)) return { kind: "youtube", embedUrl: `https://www.youtube-nocookie.com/embed/${id}?rel=0` };
  if (/\.(mp4|webm)$/i.test(url.pathname)) return { kind: "file", url: url.toString() };
  return null;
}
