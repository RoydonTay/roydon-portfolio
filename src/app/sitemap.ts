import type { MetadataRoute } from "next";
import { getPublishedPosts } from "../lib/notion";
import { getSiteUrl } from "../lib/site";

export const dynamic = "force-dynamic";

function parseValidDate(value?: string): Date | undefined {
  if (!value) return undefined;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [siteUrl, posts] = await Promise.all([getSiteUrl(), getPublishedPosts()]);

  let latestModified: Date | undefined;

  const articleEntries: MetadataRoute.Sitemap = posts.map((post) => {
    const lastModified = parseValidDate(post.lastEditedTime) ?? parseValidDate(post.date);

    if (lastModified && (!latestModified || lastModified > latestModified)) {
      latestModified = lastModified;
    }

    return {
      url: `${siteUrl}/articles/${encodeURIComponent(post.slug)}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: "weekly",
      priority: 0.8,
    };
  });

  return [
    {
      url: siteUrl,
      ...(latestModified ? { lastModified: latestModified } : {}),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${siteUrl}/articles`,
      ...(latestModified ? { lastModified: latestModified } : {}),
      changeFrequency: "daily",
      priority: 0.9,
    },
    ...articleEntries,
  ];
}
