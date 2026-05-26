import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MATRIX WEBWORKS — Bespoke Digital Experiences",
  description:
    "MATRIX WEBWORKS engineers impossible websites, SaaS platforms, and digital worlds for brands who have seen everything and still expect to be moved. Code is not a tool — it is precision made emotional.",
  keywords: [
    "web development",
    "bespoke websites",
    "Next.js development",
    "React development",
    "SaaS platforms",
    "digital experiences",
    "MATRIX WEBWORKS",
    "web design",
    "front-end engineering",
    "performance optimisation",
  ],
  authors: [{ name: "MATRIX WEBWORKS" }],
  openGraph: {
    title: "MATRIX WEBWORKS — Bespoke Digital Experiences",
    description:
      "Some websites are made. Others are engineered. MATRIX WEBWORKS crafts impossible digital worlds suspended beyond expectation.",
    type: "website",
    locale: "en_US",
    siteName: "MATRIX WEBWORKS",
  },
  twitter: {
    card: "summary_large_image",
    title: "MATRIX WEBWORKS — Bespoke Digital Experiences",
    description:
      "Some websites are made. Others are engineered. Code is precision made emotional.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts: Plus Jakarta Sans + DM Serif Display */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=DM+Serif+Display:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
