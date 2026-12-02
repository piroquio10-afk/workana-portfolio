import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import { EnchantedBackground } from "@/components/background/EnchantedBackground";
import { AppProviders } from "@/components/providers/AppProviders";
import { Cursor } from "@/components/cursor/Cursor";
import { Intro } from "@/components/intro/Intro";
import { Nav } from "@/components/layout/Nav";
import { ResumeModal } from "@/components/resume/ResumeModal";
import { site, siteUrl } from "@/content/site";
import { allSkills } from "@/content/skills";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const title = `${site.name} — ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s — ${site.name}` },
  description: site.seoDescription,
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.name }],
  keywords: ["Full-Stack Developer", "Senior Software Engineer", ...allSkills.slice(0, 18)],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    title,
    description: site.seoDescription,
    siteName: site.name,
    firstName: "Jonathan",
    lastName: "Ferreira Dos Santos",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: site.portrait.alt }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.seoDescription,
    images: ["/images/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#050607",
  colorScheme: "dark",
};

/**
 * Runs before paint: enables JS-only motion states and decides whether the intro plays
 * (skipped on repeat visits within a session and for reduced-motion users).
 */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');var m='play';try{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||sessionStorage.getItem('jfs-intro'))m='skip'}catch(e){}d.setAttribute('data-intro',m)})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: siteUrl,
  image: `${siteUrl}${site.portrait.src}`,
  knowsAbout: allSkills,
  knowsLanguage: ["Portuguese", "English", "Spanish"],
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "FIAP" },
    { "@type": "CollegeOrUniversity", name: "PUC Minas" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${interTight.variable} ${instrumentSerif.variable} ${jetbrains.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="grain text-fg">
        <a
          href="#main"
          className="sr-only z-[130] rounded-full bg-teal px-5 py-3 text-sm font-medium text-on-teal focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <AppProviders>
          <EnchantedBackground />
          <Intro />
          <Nav />
          {children}
          <ResumeModal />
          <Cursor />
        </AppProviders>
      </body>
    </html>
  );
}
