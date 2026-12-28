"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle.jsx";

const navItems = [
  { label: "Projects", href: "#projects", isAnchor: true },
  { label: "Writing", href: "/articles", homeHref: "#writing", isAnchor: false },
  { label: "Experience", href: "#experience", isAnchor: true },
];

const handleAnchorClick = (event, href) => {
  const target = document.querySelector(href);
  if (!target) {
    return;
  }

  event.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", href);
};

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header className="site-header">
      <a className="skip" href="#main-content">
        Skip to content
      </a>
      <nav className="navbar container" aria-label="Primary navigation">
        <Link
          className="brand"
          href={isHome ? "#top" : "/"}
          aria-label="Roydon Tay home"
          onClick={(event) => {
            if (isHome) handleAnchorClick(event, "#top");
          }}
        >
          Roydon Tay
        </Link>
        <div className="nav-actions">
          <ul id="primary-nav-links" className="nav-links">
            {navItems.map((item) => {
              const targetAnchor = isHome && item.homeHref ? item.homeHref : item.href;
              const useAnchor = item.isAnchor || (isHome && Boolean(item.homeHref));
              const resolvedHref = useAnchor
                ? isHome
                  ? targetAnchor
                  : `/${item.href}`
                : item.href;
              const isCurrent =
                !item.isAnchor &&
                (pathname === item.href || pathname.startsWith(`${item.href}/`));

              return (
                <li key={item.label}>
                  <Link
                    href={resolvedHref}
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={(event) => {
                      if (useAnchor && isHome) {
                        handleAnchorClick(event, targetAnchor);
                      }
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
