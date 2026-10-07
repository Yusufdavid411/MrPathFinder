import type { Metadata, Viewport } from "next";
import { AnalyticsTracker } from "@/components/AnalyticsTracker";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { siteUrl } from "@/data/site";
import "./globals.css";

const seoTitle = "David Yusuf (MrPathFinder) | Software Developer in Nigeria";
const seoDescription =
  "David Yusuf, known as MrPathFinder, is a Nigerian software developer, AI explorer and future-readiness educator building web apps, mobile apps and digital products.";
const seoImage = "/images/og-mrpathfinder.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: seoTitle,
    template: "%s | David Yusuf - MrPathFinder"
  },
  description: seoDescription,
  applicationName: "MrPathFinder",
  authors: [{ name: "David Yusuf" }],
  creator: "David Yusuf",
  publisher: "MrPathFinder",
  category: "Software Development Portfolio",
  keywords: [
    "MrPathFinder",
    "Mr Path Finder",
    "David Yusuf",
    "Yusuf David",
    "David Yusuf developer",
    "MrPathFinder developer",
    "software developer in Nigeria",
    "software engineer",
    "web developer",
    "React developer",
    "Next.js developer",
    "Flutter developer",
    "Laravel developer",
    "AI enthusiast",
    "AI explorer",
    "future readiness",
    "student development",
    "Federal University Lokoja",
    "Lokoja developer",
    "Nigerian software developer",
    "Spirit Life Ekklesia Network",
    "EFATA",
    "Unique College",
    "StarTrack"
  ],
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  openGraph: {
    title: seoTitle,
    description: seoDescription,
    url: "/",
    siteName: "MrPathFinder",
    images: [
      {
        url: seoImage,
        width: 1200,
        height: 630,
        alt: "David Yusuf, known as MrPathFinder, software developer in Nigeria"
      }
    ],
    locale: "en_NG",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: seoTitle,
    description: seoDescription,
    images: [seoImage]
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

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "David Yusuf",
    alternateName: ["MrPathFinder", "Mr Path Finder", "Yusuf David"],
    url: siteUrl,
    image: `${siteUrl}${seoImage}`,
    jobTitle: "Software Developer",
    description: seoDescription,
    nationality: "Nigerian",
    email: "mailto:yusufdavid411@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lokoja",
      addressCountry: "NG"
    },
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Federal University Lokoja"
    },
    knowsAbout: [
      "Software development",
      "React",
      "Next.js",
      "Flutter",
      "Laravel",
      "Node.js",
      "Artificial intelligence",
      "Future readiness",
      "Student development",
      "Web applications",
      "Mobile applications"
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "MrPathFinder",
    alternateName: ["David Yusuf Portfolio", "Mr Path Finder"],
    url: siteUrl,
    description: seoDescription,
    inLanguage: "en-NG",
    author: {
      "@type": "Person",
      name: "David Yusuf",
      alternateName: "MrPathFinder",
      url: siteUrl
    }
  }
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c")
          }}
        />
        <AnalyticsTracker />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
