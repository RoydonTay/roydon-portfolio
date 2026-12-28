import { getCloudflareContext } from "@opennextjs/cloudflare";

export const dynamic = "force-dynamic";

async function getIndexNowKey(): Promise<string> {
  if (process.env.INDEXNOW_KEY?.trim()) {
    return process.env.INDEXNOW_KEY.trim();
  }

  try {
    const { env } = await getCloudflareContext({ async: true });
    const cfEnv = env as Record<string, string | undefined>;
    if (cfEnv.INDEXNOW_KEY?.trim()) {
      return cfEnv.INDEXNOW_KEY.trim();
    }
  } catch {
    // Not running inside Cloudflare context.
  }

  return "";
}

export async function GET(): Promise<Response> {
  const key = await getIndexNowKey();

  if (!key) {
    return new Response("Not Found", { status: 404 });
  }

  return new Response(key, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
