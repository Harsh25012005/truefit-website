import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Suspense } from "react";
import { JsonLd } from "@/components/json-ld";
import { SamePageLinks } from "@/components/same-page-links";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { graph, organizationSchema, websiteSchema } from "@/lib/schema";
import { isPlaceholderUrl, site } from "@/lib/site";
import "./globals.css";

// Every page on this site is static: built once, served instantly from a CDN.
export const ensureStatic = "navigation";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.legalName, url: site.url }],
  creator: site.legalName,
  publisher: site.legalName,
  category: "business",
  keywords: [
    "tailor shop app",
    "tailor management app",
    "tailoring software",
    "measurement app for tailors",
    "tailor order management",
    "boutique management app",
    "stitching order tracking",
    "tailor billing app",
    "darzi app",
  ],
  formatDetection: { telephone: false, email: false, address: false },
  robots: isPlaceholderUrl
    ? // Keep preview deployments on the placeholder domain out of search results.
      { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
      },
};

export const viewport: Viewport = {
  themeColor: "#f6f7f9",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.language} className={jakarta.variable} data-scroll-behavior="smooth">
      <body className="min-h-dvh overflow-x-clip bg-gutter bg-hatch font-sans text-ink antialiased">
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-ink px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <div className="relative mx-auto flex min-h-dvh max-w-[84rem] flex-col border-x border-line bg-canvas">
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </div>
        <SamePageLinks />
        <Suspense>
          <ScrollReveal />
        </Suspense>
        <JsonLd data={graph(organizationSchema(), websiteSchema())} />
      </body>
    </html>
  );
}
