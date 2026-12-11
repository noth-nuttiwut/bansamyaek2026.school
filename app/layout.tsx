import './globals.css'
import type { Metadata } from 'next'
import type { Viewport } from 'next'
import { Sarabun } from 'next/font/google'

import Header from '@/components/GeminiGen/Header'
import Footer from '@/components/GeminiGen/Footer'
import { SITE_CONFIG, SITE_URL } from '@/libs/siteConfig'

const sarabun = Sarabun({
  subsets: ['thai'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic', ],
  variable: '--font-sarabun',
  display: 'swap',
  preload: true
})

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
    <html lang="th">
      <body className="text-gray-800" style={{ fontFamily: sarabun.style.fontFamily }}>
        <script
          type="application/ld+json"
          // JSON.stringify output is safe here: no user input; escape "<" defensively.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schoolJsonLd).replace(/</g, '\\u003c') }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:px-5 focus:py-3 focus:rounded-xl focus:bg-white focus:text-orange-800 focus:font-bold focus:shadow-xl focus:ring-4 focus:ring-orange-500/50"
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