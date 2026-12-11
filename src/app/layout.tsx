import type { Metadata } from "next";

import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/lib/content";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: `${site.fullName} | Personal Site`,
    template: `%s | ${site.fullName}`,
  },
  description: site.tagline,
};

export const viewport = {
  themeColor: "#e9effb",
  colorScheme: "light" as const,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="site-skip-link no-print">
          Skip to content
        </a>
        <div className="site-frame">
          <SiteHeader />
          <main id="main-content" tabIndex={-1} className="site-main">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
