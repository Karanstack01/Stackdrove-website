import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { BackToTop } from "@/components/BackToTop";
import { CookieBanner } from "@/components/CookieBanner";
import { DiscoveryCallProvider } from "@/components/DiscoveryCallProvider";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RouteTransition } from "@/components/RouteTransition";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SectionChoreographer } from "@/components/SectionChoreographer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CursorAura } from "@/components/ui/CursorAura";
import { SITE_CONFIG } from "@/lib/site-config";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const ogImageUrl = `${SITE_CONFIG.websiteUrl}/opengraph-image`;
const isHttpsSite = SITE_CONFIG.websiteUrl.startsWith("https://");

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F4EC" },
    { media: "(prefers-color-scheme: dark)", color: "#141916" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.websiteUrl),
  title: {
    default: `${SITE_CONFIG.company} | Business Systems Engineering & Operations Automation`,
    template: `%s | ${SITE_CONFIG.company}`,
  },
  description: SITE_CONFIG.primaryPositioning,
  applicationName: SITE_CONFIG.company,
  icons: {
    icon: [
      { url: "/favicons/stackdrove-favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicons/stackdrove-favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicons/stackdrove-favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicons/stackdrove-favicon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicons/stackdrove-favicon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/favicons/stackdrove-favicon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: ["/favicons/stackdrove-favicon-32.png"],
    apple: [
      { url: "/favicons/stackdrove-favicon-180.png", sizes: "180x180", type: "image/png" },
    ],
  },
  keywords: [
    "Business Systems Engineering",
    "Business Process Automation",
    "Workflow Automation",
    "Custom Business Systems",
    "CRM Development",
    "HRMS Solutions",
    "MIS Dashboard",
    "Operations Automation",
    "Business Process Optimization",
    "Data Management Executive",
    "StackDrove",
  ],
  authors: [{ name: SITE_CONFIG.founder }],
  creator: SITE_CONFIG.company,
  publisher: SITE_CONFIG.company,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: SITE_CONFIG.company,
    title: `${SITE_CONFIG.company} — ${SITE_CONFIG.brandStatement}`,
    description: SITE_CONFIG.primaryPositioning,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: `${SITE_CONFIG.company} — ${SITE_CONFIG.brandStatement}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.company} — ${SITE_CONFIG.brandStatement}`,
    description: SITE_CONFIG.primaryPositioning,
    images: [
      {
        url: "/twitter-image",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.company} — ${SITE_CONFIG.brandStatement}`,
      },
    ],
  },
  other: {
    "og:image:width": "1200",
    "og:image:height": "630",
    "og:image:type": "image/png",
    "twitter:image:alt": `${SITE_CONFIG.company} — ${SITE_CONFIG.brandStatement}`,
    ...(isHttpsSite ? { "og:image:secure_url": ogImageUrl } : {}),
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `(function(){try{var t=localStorage.getItem("stackdrove_theme_v1");if(t==="dark"){document.documentElement.setAttribute("data-theme","dark");document.documentElement.classList.add("dark");}else{document.documentElement.setAttribute("data-theme","light");}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.company,
    url: SITE_CONFIG.websiteUrl,
    email: SITE_CONFIG.email,
    description: SITE_CONFIG.primaryPositioning,
    founder: {
      "@type": "Person",
      name: SITE_CONFIG.founder,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "New Delhi",
      addressCountry: "IN",
    },
    slogan: SITE_CONFIG.tagline,
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} scroll-smooth`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-[100svh] flex-col bg-[var(--sd-bg)] text-[var(--sd-text)] antialiased transition-colors duration-200">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <ThemeProvider>
          <DiscoveryCallProvider>
            <ScrollProgress />
            <CursorAura />
            <Header />
            <SectionChoreographer />
            <main className="flex flex-1 flex-col">
              <RouteTransition>{children}</RouteTransition>
            </main>
            <Footer />
            <CookieBanner />
            <BackToTop />
          </DiscoveryCallProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
