import type { Metadata, Viewport } from "next";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { siteUrl } from "@/data/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "MrPathFinder | David Yusuf",
    template: "%s | MrPathFinder"
  },
  description:
    "Software engineer, builder and future-readiness educator exploring technology, artificial intelligence, opportunity and the future.",
  applicationName: "MrPathFinder",
  authors: [{ name: "David Yusuf" }],
  keywords: [
    "MrPathFinder",
    "David Yusuf",
    "software engineer",
    "AI enthusiast",
    "future readiness",
    "student development",
    "Federal University Lokoja"
  ],
  openGraph: {
    title: "MrPathFinder | David Yusuf",
    description:
      "Building solutions, exploring the future and helping young people prepare for it.",
    url: siteUrl,
    siteName: "MrPathFinder",
    images: [
      {
        url: "/images/david-hero.jpg",
        width: 1440,
        height: 1800,
        alt: "David Yusuf, MrPathFinder"
      }
    ],
    locale: "en_NG",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "MrPathFinder | David Yusuf",
    description:
      "Software engineer, builder and future-readiness educator exploring technology, AI and opportunity.",
    images: ["/images/david-hero.jpg"]
  },
  icons: {
    icon: "/icon.svg"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AnalyticsTracker />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
