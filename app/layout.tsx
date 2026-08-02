import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "./providers";
import { site } from "@/lib/content";

// NOTE: We use a premium system font stack (instead of `next/font/google`) so the
// site builds in environments without outbound network access to Google Fonts.
// The stack below resolves to SF Pro/Inter-equivalent on Apple, Segoe UI on
// Windows, and falls back gracefully elsewhere. Arabic uses the user's
// installed Arabic system fonts for proper Qur'anic rendering.
const fontVars = {
  "--font-sans":
    'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif',
  "--font-display":
    '"Playfair Display", ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
  "--font-arabic":
    '"Amiri", "Scheherazade New", "Traditional Arabic", "Noto Naskh Arabic", "Geeza Pro", serif',
} as React.CSSProperties;

const siteUrl = "https://quranwithakhi.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${site.name} — Learn the Quran with Confidence`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Quran classes online",
    "Quran memorization",
    "Hifz classes",
    "Tajweed classes",
    "learn Quran reading",
    "live Quran classes",
    "Quran with Akhi",
    "online Quran teacher",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    title: `${site.name} — Learn the Quran with Confidence`,
    description: site.description,
    url: siteUrl,
    siteName: site.name,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: site.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Learn the Quran with Confidence`,
    description: site.description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#05070a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" style={fontVars}>
      <body className="bg-ink-950 font-sans text-white">
        <Providers>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-emerald-500 focus:px-4 focus:py-2 focus:text-sm focus:text-ink-950"
          >
            Skip to content
          </a>
          {children}
        </Providers>
      </body>
    </html>
  );
}
