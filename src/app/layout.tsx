import type { Metadata } from "next";
import Script from "next/script";
import { getStaticSiteUrl } from "../lib/site";
import "../styles/globals.css";

const siteUrl = getStaticSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Roydon Tay",
    template: "%s | Roydon Tay",
  },
  description:
    "Projects, technical writeups, reflection articles, and AI/ML research by Roydon Tay, Data Science and Computer Science undergraduate at NUS.",
  icons: {
    icon: [{ url: "/favicon.jpeg", type: "image/jpeg" }],
    shortcut: "/favicon.jpeg",
    apple: "/favicon.jpeg",
  },
  alternates: {
    types: {
      "application/atom+xml": [{ url: "/feed.xml", title: "Roydon Tay — Writing" }],
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Roydon Tay",
    title: "Roydon Tay",
    description:
      "Projects, technical writeups, reflections, and applied AI/ML research by Roydon Tay.",
    images: [
      {
        url: "/og-image.png?v=3",
        width: 2400,
        height: 1254,
        type: "image/png",
        alt: "Roydon Tay — Projects & Publications, Writing, and Experience",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Roydon Tay",
    description:
      "Projects, technical writeups, reflections, and applied AI/ML research by Roydon Tay.",
    images: ["/og-image.png?v=3"],
  },
};

const themeInitScript = `
document.documentElement.classList.add("js");
try {
  var t = localStorage.getItem("theme");
  if (t !== "light" && t !== "dark") {
    t = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.dataset.theme = t;
} catch (e) {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Public+Sans:ital,wght@0,400;0,500;0,600;1,400&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,500;0,8..60,600;1,8..60,400&display=swap"
          rel="stylesheet"
        />
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
