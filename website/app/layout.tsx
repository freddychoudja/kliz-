import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageMotion } from "@/components/PageMotion";
import { SmoothScroll } from "@/components/SmoothScroll";
import { asset } from "@/lib/site";
import "./globals.css";

/* Gambarino and General Sans by Indian Type Foundry, free under the ITF Free Font License (Fontshare). */
const display = localFont({
  src: "./fonts/gambarino-400.woff2",
  weight: "400",
  variable: "--font-display",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

const text = localFont({
  src: [
    { path: "./fonts/general-sans-400.woff2", weight: "400" },
    { path: "./fonts/general-sans-500.woff2", weight: "500" },
    { path: "./fonts/general-sans-600.woff2", weight: "600" },
  ],
  variable: "--font-text",
  display: "swap",
});

const SITE = "https://freddychoudja.github.io/kliz-";

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE}/`),
  title: {
    default: "kliz: one publish, every search engine notified",
    template: "%s · kliz",
  },
  description:
    "kliz tells Bing, Yandex, Naver, Seznam, Yep and Google about your new and updated pages the moment you publish. An open-source Python CLI, GitHub Action and library, built by its community.",
  openGraph: {
    type: "website",
    title: "kliz: one publish, every search engine notified",
    description:
      "An open-source Python CLI, GitHub Action and library that notifies search engines the moment you publish.",
    url: `${SITE}/`,
    images: [`${SITE}/brand/social-preview.png`],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: asset("/assets/favicon.svg"), type: "image/svg+xml" },
      { url: asset("/assets/favicon-32.png"), sizes: "32x32", type: "image/png" },
    ],
    apple: asset("/assets/apple-touch-icon.png"),
  },
};

export const viewport: Viewport = { themeColor: "#101820" };

/* Marks the page as scripted before paint, so entrance states never hide content without a script. */
const jsFlag = `document.documentElement.classList.add("js")`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Nav />
        <div id="page">
          {children}
          <Footer />
        </div>
        <SmoothScroll />
        <PageMotion />
      </body>
    </html>
  );
}
