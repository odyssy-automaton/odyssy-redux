import type { Metadata, Viewport } from "next";
import { Red_Hat_Mono, Rubik } from "next/font/google";
import Link from "next/link";
import AsciiTransition from "@/components/AsciiTransition";
import CommandBar from "@/components/CommandBar";
import Header from "@/components/Header";
import Logo from "@/components/Logo";
import { THEME_SCRIPT } from "@/lib/theme";
import { getEntries, getPosts } from "@/lib/journal";
import { NAV, SITE, SOCIAL } from "@/lib/site";
import "./globals.css";

const rubik = Rubik({ subsets: ["latin"], variable: "--font-rubik" });
const mono = Red_Hat_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Odyssy: tools for self-organizing groups", template: "%s | Odyssy" },
  description: SITE.description,
  openGraph: { siteName: SITE.name, type: "website", images: ["/img/odyssy-icon.png"] },
  twitter: { card: "summary" },
  alternates: { types: { "application/rss+xml": "/journal/rss.xml" } },
};

export const viewport: Viewport = { themeColor: "#130c26" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const [latest] = getPosts();
  return (
    <html lang="en" className={`${rubik.variable} ${mono.variable}`} data-scroll-behavior="smooth" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <AsciiTransition />
        <Header logo={<Logo />} />
        <main id="main">{children}</main>
        <footer className="site-footer">
          <p>© {new Date().getFullYear()} Odyssy</p>
          <nav aria-label="Footer">
            {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
            <a href="/journal/rss.xml">RSS</a>
          </nav>
          <nav aria-label="Social">
            {SOCIAL.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}
          </nav>
        </footer>
        <CommandBar latest={latest && { slug: latest.slug, title: latest.title }} posts={getEntries()} />
      </body>
    </html>
  );
}
