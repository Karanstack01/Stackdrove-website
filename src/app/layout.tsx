import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import { BackToTop } from "@/components/BackToTop";
import { CookieBanner } from "@/components/CookieBanner";
import { DiscoveryCallProvider } from "@/components/DiscoveryCallProvider";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SITE_CONFIG } from "@/lib/site-config";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.websiteUrl),
  title: {
    default: `${SITE_CONFIG.company} | Business Systems Engineering & Operations Automation`,
    template: `%s | ${SITE_CONFIG.company}`,
  },
  description: SITE_CONFIG.primaryPositioning,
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
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.websiteUrl,
    siteName: SITE_CONFIG.company,
    title: `${SITE_CONFIG.company} — ${SITE_CONFIG.brandStatement}`,
    description: SITE_CONFIG.primaryPositioning,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.company} — ${SITE_CONFIG.brandStatement}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.company} — ${SITE_CONFIG.brandStatement}`,
    description: SITE_CONFIG.primaryPositioning,
    images: ["/twitter-image"],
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
      className={`${montserrat.variable} ${inter.variable} scroll-smooth`}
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
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <CookieBanner />
            <BackToTop />
          </DiscoveryCallProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
