import { getCloudflareContext } from "@opennextjs/cloudflare";

const DEFAULT_SITE_URL = "https://roydon-portfolio.roydontay21.workers.dev";

function normalizeSiteUrl(raw?: string | null): string {
  const trimmed = (raw || "").trim().replace(/\/+$/, "");
  return trimmed || DEFAULT_SITE_URL;
}

export function getStaticSiteUrl(): string {
  return normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
}

export async function getSiteUrl(): Promise<string> {
  if (process.env.NEXT_PUBLIC_SITE_URL?.trim()) {
    return normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  }

  try {
    const { env } = await getCloudflareContext({ async: true });
    const cfEnv = env as Record<string, string | undefined>;
    if (cfEnv.NEXT_PUBLIC_SITE_URL?.trim()) {
      return normalizeSiteUrl(cfEnv.NEXT_PUBLIC_SITE_URL);
    }
  } catch {
    // Not running inside Cloudflare context (e.g., next build).
  }

  return DEFAULT_SITE_URL;
}
