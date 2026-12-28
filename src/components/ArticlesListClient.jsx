"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "./Icons.jsx";

function formatDisplayDate(dateStr) {
  if (!dateStr) return "";
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export default function ArticlesListClient({ posts }) {
  const [selectedTag, setSelectedTag] = useState("all");

  const allTags = useMemo(() => {
    const tagSet = new Set();
    for (const post of posts) {
      for (const tag of post.tags ?? []) {
        tagSet.add(tag);
      }
    }
    return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (selectedTag === "all") return posts;
    return posts.filter((post) => (post.tags ?? []).includes(selectedTag));
  }, [posts, selectedTag]);

  if (!posts || posts.length === 0) {
    return (
      <p className="index-empty">
        Long-form project writeups and reflection notes will appear here as they are published. In
        the meantime, see{" "}
        <Link href="/#projects">Projects &amp; Publications</Link> or browse recent code on{" "}
        <a href="https://github.com/RoydonTay" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        .
      </p>
    );
  }

  return (
    <>
      {allTags.length > 0 && (
        <div className="filter-bar" role="group" aria-label="Filter articles by tag">
          <button
            type="button"
            className={`filter-chip ${selectedTag === "all" ? "is-active" : ""}`.trim()}
            aria-pressed={selectedTag === "all"}
            onClick={() => setSelectedTag("all")}
          >
            All ({posts.length})
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              type="button"
              className={`filter-chip ${selectedTag === tag ? "is-active" : ""}`.trim()}
              aria-pressed={selectedTag === tag}
              onClick={() => setSelectedTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>
      )}

      <ul className="index-list">
        {filteredPosts.map((post) => (
          <li key={post.id} className="index-item">
            <Link href={`/articles/${post.slug}`} className="index-row">
              <div className="index-row__main">
                <div className="index-row__heading">
                  <span className="index-row__title">{post.title}</span>
                </div>
                {post.summary && <p className="index-row__summary">{post.summary}</p>}
                {post.tags && post.tags.length > 0 && (
                  <ul className="index-row__tags" aria-label="Article tags">
                    {post.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="index-row__aside">
                {post.date && (
                  <time className="index-row__date" dateTime={post.date}>
                    {formatDisplayDate(post.date)}
                  </time>
                )}
                <ArrowRight />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
