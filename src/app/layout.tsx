import localFont from "next/font/local";
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

const geist = localFont({ src: "./fonts/geist.woff2", weight: "100 900", display: "swap" });

const title = "Andrew Wilkes | Software Engineer";
const description = profile.description;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | Andrew Wilkes" },
  description,
  alternates: { canonical: "/" },
  authors: [{ name: "Andrew Wilkes" }],
  creator: "Andrew Wilkes",
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Andrew Wilkes Portfolio",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Andrew Wilkes portfolio preview"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply the saved palette before the browser paints the page. */}
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            if (localStorage.getItem("theme") === "dark") {
              document.documentElement.dataset.theme = "dark";
            }
          } catch {}
        ` }} />
      </head>
      <body className={geist.className}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        {children}
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
