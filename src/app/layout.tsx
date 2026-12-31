import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { BackToTop } from "@/components/BackToTop";
import { FloatingContact } from "@/components/FloatingContact";
import { LogoCoverReveal } from "@/components/ui/LogoCoverReveal";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { UtmCapture } from "@/components/analytics/UtmCapture";
import { CookieBanner } from "@/components/CookieBanner";
import { DiscoveryCallProvider } from "@/components/DiscoveryCallProvider";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { RouteTransition } from "@/components/RouteTransition";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ScrollRail } from "@/components/ScrollRail";
import { SectionChoreographer } from "@/components/SectionChoreographer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CursorAura } from "@/components/ui/CursorAura";
import { StealthMatrixField } from "@/components/ui/StealthMatrixField";
import { SITE_CONFIG } from "@/lib/site-config";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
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
    { media: "(prefers-color-scheme: light)", color: "#F7F5F2" },
    { media: "(prefers-color-scheme: dark)", color: "#080706" },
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

const themeInitScript = `(function(){try{var d=document.documentElement;d.classList.add("js");var t=localStorage.getItem("stackdrove_theme_v3");if(t==="dark"){d.setAttribute("data-theme","dark");d.classList.add("dark");}else{d.setAttribute("data-theme","light");d.classList.remove("dark");}}catch(e){}})();`;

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
    telephone: SITE_CONFIG.phone,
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
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${inter.variable} scroll-smooth`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-[100svh] flex-col bg-[var(--sd-bg)] text-[var(--sd-text)] antialiased transition-colors duration-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-brand focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-brand-ink focus:shadow-lg"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <ThemeProvider>
          <DiscoveryCallProvider>
            <LogoCoverReveal />
            <ScrollProgress />
            <ScrollRail />
            <StealthMatrixField />
            <div aria-hidden="true" className="sd-paper-grain" />
            <CursorAura />
            <Header />
            <SectionChoreographer />
            <main id="main-content" tabIndex={-1} className="sd-main-curtain relative z-10 flex flex-1 flex-col outline-none">
              <RouteTransition>{children}</RouteTransition>
            </main>
            <div className="sd-revealing-footer">
              <Footer />
            </div>
            <CookieBanner />
            <FloatingContact />
            <BackToTop />
            <UtmCapture />
            <GoogleAnalytics />
          </DiscoveryCallProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
