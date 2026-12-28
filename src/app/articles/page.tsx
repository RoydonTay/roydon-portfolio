import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../../components/Navbar.jsx";
import Footer from "../../components/Footer.jsx";
import ArticlesListClient from "../../components/ArticlesListClient.jsx";
import { ArrowLeft } from "../../components/Icons.jsx";
import { getPublishedPosts } from "../../lib/notion";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Project writeups, technical essays, and reflection articles on agentic systems, machine learning engineering, and applied AI by Roydon Tay Kaiying.",
  alternates: {
    canonical: "/articles",
  },
};

export default async function ArticlesPage() {
  const posts = await getPublishedPosts();

  return (
    <>
      <Navbar />
      <main id="main-content" className="page-main">
        <div className="container">
          <Link href="/" className="page-back">
            <ArrowLeft />
            <span>Home</span>
          </Link>
          <header className="articles-page__header">
            <h1>Writing &amp; Project Notes</h1>
            <p className="articles-page__lead">
              Project writeups, reflections, and technical notes on LLM agents, semantic retrieval,
              and machine learning engineering.
            </p>
          </header>
          <ArticlesListClient posts={posts} />
        </div>
      </main>
      <Footer />
    </>
  );
}
