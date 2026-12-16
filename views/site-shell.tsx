import '@/app/globals.css'
import type { ReactNode } from 'react'
import type { Metadata, Viewport } from 'next'
import { IBM_Plex_Sans_Thai, Sarabun } from 'next/font/google'

import TopBar from '@/components/layout/TopBar'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import SiteAlerts from '@/components/announcements/SiteAlerts'
import Splash from '@/components/layout/Splash'
import { getDictionary } from '@/dictionaries'
import { OG_LOCALE, localizePath, type Locale } from '@/lib/i18n'
import { SITE_CONFIG, SITE_URL } from '@/lib/siteConfig'
import { getSplashEvents, splashScript } from '@/lib/splash'

// Body text. Latin subset included so English text does not fall back to a system font.
const sarabun = Sarabun({
  subsets: ['thai', 'latin'],
  weight: ['400', '500', '600'],
  variable: '--font-sarabun',
  display: 'swap',
})

// Headings, navigation and buttons.
const plexThai = IBM_Plex_Sans_Thai({
  subsets: ['thai', 'latin'],
  weight: ['600', '700'],
  variable: '--font-plex-thai',
  display: 'swap',
})

// Runs before first paint: applies the saved theme, else the OS preference, and follows OS
// changes while the visitor has not chosen a theme. See ThemeToggle for the writer side.
const themeScript = `(function(){try{var d=document.documentElement,m=matchMedia("(prefers-color-scheme: dark)"),s=function(){var t=localStorage.getItem("theme");d.dataset.theme=t==="dark"||t==="light"?t:m.matches?"dark":"light"};s();m.addEventListener("change",s)}catch(e){}})()`;

/** Site-wide metadata for a locale; used by both root layouts. */
export function siteMetadata(lang: Locale): Metadata {
  const { meta } = getDictionary(lang)
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: meta.homeTitle, template: `%s | ${meta.siteName}` },
    description: meta.description,
    keywords: ["โรงเรียนบ้านสามแยก อำเภอเกาะจันทร์", "Bansamyaek School", "โรงเรียนชลบุรี", "การศึกษาออนไลน์"],
    authors: [{ name: "Bansamyaek School" }],
    icons: { icon: "/favicon.ico", apple: "/logo.png" },
    openGraph: {
      type: "website",
      locale: OG_LOCALE[lang],
      url: localizePath(lang, '/'),
      siteName: meta.siteName,
      images: [{ url: "/logo.png", width: 1000, height: 1000, alt: meta.logoAlt }],
    },
  }
}

// Do not set maximumScale / userScalable: blocking pinch-zoom fails WCAG 1.4.4.
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#101727' },
  ],
}

/**
 * The document shell shared by the two root layouts: app/(th)/layout.tsx (Thai, unprefixed URLs) and
 * app/(en)/layout.tsx (English, /en/...). Each passes its locale, which sets <html lang>.
 */
export default async function SiteShell({ lang, children }: { lang: Locale; children: ReactNode }) {
  const dict = getDictionary(lang)
  // Same cached feed request as the notices bar (lib/announcements.ts).
  const splashEvents = await getSplashEvents()

  // Structured data for search engines (schema.org School). Values come from SITE_CONFIG.
  const schoolJsonLd = {
    "@context": "https://schema.org",
    "@type": "School",
    name: lang === 'th' ? SITE_CONFIG.schoolName : SITE_CONFIG.schoolNameEng,
    alternateName: lang === 'th' ? SITE_CONFIG.schoolNameEng : SITE_CONFIG.schoolName,
    url: `${SITE_URL}${localizePath(lang, '/')}`.replace(/\/$/, ''),
    logo: `${SITE_URL}/logo.png`,
    telephone: SITE_CONFIG.contact.phone,
    email: SITE_CONFIG.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "40 หมู่ 5 ตำบลท่าบุญมี",
      addressLocality: "อำเภอเกาะจันทร์",
      addressRegion: "ชลบุรี",
      postalCode: "20240",
      addressCountry: "TH",
    },
    sameAs: [SITE_CONFIG.social.facebook, SITE_CONFIG.social.youtube],
  }

  return (
    // suppressHydrationWarning: the theme script sets data-theme before React hydrates.
    <html lang={lang} className={`${sarabun.variable} ${plexThai.variable}`} suppressHydrationWarning>
      {/* This module is the root layout body for both locales (rendered by app/(th)/layout.tsx and
          app/(en)/layout.tsx), so the App Router <head> element is correct here. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Picks and shows the splash screen before the first paint (lib/splash.ts). */}
        <script dangerouslySetInnerHTML={{ __html: splashScript(splashEvents) }} />
      </head>
      <body className="bg-surface text-fg font-sans antialiased">
        <script
          type="application/ld+json"
          // JSON.stringify output is safe here: no user input; escape "<" defensively.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schoolJsonLd).replace(/</g, '\\u003c') }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:px-5 focus:py-3 focus:rounded-xl focus:bg-surface-raised focus:text-brand focus:font-bold focus:shadow-xl focus:ring-4 focus:ring-focus"
        >
          {dict.common.skipToContent}
        </a>
        <TopBar lang={lang} dict={dict} />
        <Header lang={lang} header={dict.header} nav={dict.nav} common={dict.common} />
        <SiteAlerts lang={lang} labels={dict.alerts} newTab={dict.common.newTab} />
        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <Footer lang={lang} dict={dict} />
        <Splash dict={dict} events={splashEvents} />
      </body>
    </html>
  )
}
