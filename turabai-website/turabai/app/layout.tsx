import "./globals.css";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { JsonLd } from "@/components/ui";
import { site, waLink } from "@/lib/config";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "TurabAI", template: "%s | TurabAI" },
  verification: site.gsc ? { google: site.gsc } : undefined,
};
export const viewport: Viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#FCF0DD" }, { media: "(prefers-color-scheme: dark)", color: "#1C1009" }] };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const org = {
    "@type": ["Organization", "ProfessionalService"], "@id": `${site.url}/#org`, name: site.name, url: site.url,
    logo: `${site.url}/logo-mark.webp`, image: `${site.url}/og.jpg`, email: site.email, slogan: site.tagline,
    ...(site.whatsapp && { telephone: `+${site.whatsapp}` }),
    ...(site.address && { address: { "@type": "PostalAddress", streetAddress: site.address, addressLocality: site.city, addressCountry: "PK" } }),
  };
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}` }} />
        {/* Loaded from Google Fonts; system fonts are the fallback */}
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700&family=Figtree:wght@400;500;600&display=swap" />
        <style>{`:root{--font-display:'Outfit';--font-body:'Figtree'}`}</style>
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 btn">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {waLink() && <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn fixed bottom-4 right-4 z-40 shadow-lg">WhatsApp</a>}
        <JsonLd data={{ "@graph": [org, { "@type": "WebSite", name: site.name, url: site.url, publisher: { "@id": `${site.url}/#org` } }] }} />
        {/^G-[A-Z0-9]+$/.test(site.gaId) && <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${site.gaId}')`}</Script>
        </>}
      </body>
    </html>
  );
}
