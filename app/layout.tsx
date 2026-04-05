import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://claudecourse.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    template: "%s | Claude Course",
    default: "Claude Course — Free AI Course. Build by Doing.",
  },

  description:
    "The free Claude Code course that teaches AI-assisted development by building a real project from scratch. Learn Claude, Next.js, and modern tooling — build by doing.",

  keywords: [
    "Claude Code",
    "Claude AI",
    "AI coding course",
    "free AI course",
    "learn Claude",
    "Anthropic Claude",
    "AI-assisted development",
    "Next.js course",
    "build by doing",
    "AI programming",
    "LLM development",
    "AI tools for developers",
  ],

  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Claude Course",
    title: "Claude Course — Free AI Course. Build by Doing.",
    description:
      "The free Claude Code course that teaches AI-assisted development by building a real project from scratch.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Claude Course — Free AI Course. Build by Doing.",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Claude Course — Free AI Course. Build by Doing.",
    description:
      "The free Claude Code course that teaches AI-assisted development by building a real project from scratch.",
    images: ["/og.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Claude Course",
    description:
      "The free Claude Code course that teaches AI-assisted development by building a real project from scratch. Learn Claude, Next.js, and modern tooling — build by doing.",
    url: siteUrl,
    isAccessibleForFree: true,
    provider: {
      "@type": "Organization",
      name: "Claude Course",
      url: siteUrl,
    },
    educationalLevel: "Beginner to Intermediate",
    teaches: [
      "Claude Code",
      "AI-assisted development",
      "Next.js",
      "Full-stack development",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Claude Course",
    url: siteUrl,
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
