import './globals.css'
import type { Metadata } from 'next'
import type { Viewport } from 'next'
import { IBM_Plex_Sans_Thai, Sarabun } from 'next/font/google'

import Header from '@/components/GeminiGen/Header'
import Footer from '@/components/GeminiGen/Footer'
import { SITE_CONFIG, SITE_URL } from '@/libs/siteConfig'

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

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "โรงเรียนบ้านสามแยก อำเภอเกาะจันทร์ | Bansamyaek School",
    template: "%s | โรงเรียนบ้านสามแยก อำเภอเกาะจันทร์"
  },
  description: "โรงเรียนบ้านสามแยก อำเภอเกาะจันทร์ จ.ชลบุรี ขับเคลื่อนด้วยนวัตกรรม ทำโรงเรียนให้เหมือนบ้าน ประสานสัมพันธ์ชุมชน ยกระดับผลการเรียนรู้ สู่ทักษะในอนาคต",
  keywords: ["โรงเรียนบ้านสามแยก อำเภอเกาะจันทร์", "Bansamyaek School", "โรงเรียนชลบุรี", "การศึกษาออนไลน์"],
  authors: [{ name: "Bansamyaek School" }],
  icons: {
    icon: "/favicon.ico",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "th_TH",
    url: "/",
    siteName: "โรงเรียนบ้านสามแยก อำเภอเกาะจันทร์",
    images: [
      {
        url: "/logo.png",
        width: 1000,
        height: 1000,
        alt: "โรงเรียนบ้านสามแยก อำเภอเกาะจันทร์",
      },
    ],
  },
};
 
// Do not set maximumScale / userScalable: blocking pinch-zoom fails WCAG 1.4.4.
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#101727' },
  ],
}

// Structured data for search engines (schema.org School). Values come from SITE_CONFIG.
const schoolJsonLd = {
  "@context": "https://schema.org",
  "@type": "School",
  name: SITE_CONFIG.schoolName,
  alternateName: SITE_CONFIG.schoolNameEng,
  url: SITE_URL,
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    // suppressHydrationWarning: the theme script sets data-theme before React hydrates.
    <html lang="th" className={`${sarabun.variable} ${plexThai.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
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
          ข้ามไปยังเนื้อหาหลัก
        </a>
        <Header />
        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}