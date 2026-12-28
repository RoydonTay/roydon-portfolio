import { getPublishedPosts } from "../../lib/notion";
import { getSiteUrl } from "../../lib/site";

export const dynamic = "force-dynamic";

const MAX_FEED_ITEMS = 50;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function toIsoString(value?: string): string | null {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed.toISOString();
}

export async function GET(): Promise<Response> {
  const [siteUrl, posts] = await Promise.all([getSiteUrl(), getPublishedPosts()]);
  const recentPosts = posts.slice(0, MAX_FEED_ITEMS);
  const feedUrl = `${siteUrl}/feed.xml`;

  let latestUpdated = "";
  for (const post of recentPosts) {
    const candidate = toIsoString(post.lastEditedTime) ?? toIsoString(post.date);
    if (candidate && (!latestUpdated || candidate > latestUpdated)) {
      latestUpdated = candidate;
    }
  }
  const feedUpdated = latestUpdated || "2026-01-01T00:00:00.000Z";

  const entriesXml = recentPosts
    .map((post) => {
      const articleUrl = `${siteUrl}/articles/${encodeURIComponent(post.slug)}`;
      const published = toIsoString(post.date);
      const updated = toIsoString(post.lastEditedTime) ?? published ?? feedUpdated;
      const categoriesXml = post.tags
        .map((tag) => `    <category term="${escapeXml(tag)}" />`)
        .join("\n");

      return [
        "  <entry>",
        `    <id>${escapeXml(articleUrl)}</id>`,
        `    <title>${escapeXml(post.title)}</title>`,
        `    <link href="${escapeXml(articleUrl)}" rel="alternate" type="text/html" />`,
        `    <updated>${updated}</updated>`,
        published ? `    <published>${published}</published>` : null,
        post.summary ? `    <summary>${escapeXml(post.summary)}</summary>` : null,
        categoriesXml || null,
        "  </entry>",
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<feed xmlns="http://www.w3.org/2005/Atom">',
    `  <id>${escapeXml(feedUrl)}</id>`,
    "  <title>Roydon Tay Kaiying — Articles</title>",
    "  <subtitle>Technical essays and notes on agentic systems, machine learning engineering, and applied AI.</subtitle>",
    `  <link href="${escapeXml(feedUrl)}" rel="self" type="application/atom+xml" />`,
    `  <link href="${escapeXml(siteUrl)}" rel="alternate" type="text/html" />`,
    `  <updated>${feedUpdated}</updated>`,
    "  <author>",
    "    <name>Roydon Tay Kaiying</name>",
    `    <uri>${escapeXml(siteUrl)}</uri>`,
    "  </author>",
    entriesXml,
    "</feed>",
    "",
  ]
    .filter((line) => line !== "")
    .join("\n");

  return new Response(`${xml}\n`, {
    status: 200,
    headers: {
      "Content-Type": "application/atom+xml; charset=utf-8",
      "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
