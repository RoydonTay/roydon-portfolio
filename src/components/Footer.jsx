import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>Roydon Tay Kaiying · Singapore</p>
        <div className="site-footer__links" aria-label="Footer links">
          <a href="https://github.com/RoydonTay" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/roydon-tay/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <Link href="/feed.xml">Atom Feed</Link>
        </div>
      </div>
    </footer>
  );
}
