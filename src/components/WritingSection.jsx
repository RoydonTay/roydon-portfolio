"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "./Icons.jsx";

function formatShortDate(dateStr) {
  if (!dateStr) return "";
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(parsed);
}

export default function WritingSection({ posts }) {
  const safePosts = posts ?? [];
  const [selectedTag, setSelectedTag] = useState("all");

  const allTags = useMemo(() => {
    const tagSet = new Set();
    for (const post of safePosts) {
      for (const tag of post.tags ?? []) {
        tagSet.add(tag);
      }
    }
    return Array.from(tagSet).sort((a, b) => a.localeCompare(b));
  }, [safePosts]);

  const filteredPosts = useMemo(() => {
    if (selectedTag === "all") return safePosts;
    return safePosts.filter((post) => (post.tags ?? []).includes(selectedTag));
  }, [safePosts, selectedTag]);

  return (
    <section className="home-section" id="writing" aria-labelledby="writing-title">
      <div className="home-section__head">
        <h2 className="home-section__title" id="writing-title">
          Writing
        </h2>
        <Link href="/articles" className="home-section__more">
          <span>All writing</span>
          <ArrowRight />
        </Link>
      </div>

      {allTags.length > 0 && (
        <div className="filter-bar" role="group" aria-label="Filter writing by tag">
          <button
            type="button"
            className={`filter-chip ${selectedTag === "all" ? "is-active" : ""}`.trim()}
            aria-pressed={selectedTag === "all"}
            onClick={() => setSelectedTag("all")}
          >
            All ({safePosts.length})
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

      {filteredPosts.length > 0 ? (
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
                    <ul className="index-row__tags" aria-label="Tags">
                      {post.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="index-row__aside">
                  {post.date && (
                    <time className="index-row__date" dateTime={post.date}>
                      {formatShortDate(post.date)}
                    </time>
                  )}
                  <ArrowRight />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="index-empty">
          Project writeups, essays, and reflections appear here as they are published. Browse recent
          code on{" "}
          <a href="https://github.com/RoydonTay" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          .
        </p>
      )}
    </section>
  );
}
