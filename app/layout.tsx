import './globals.css'
import type { Metadata } from 'next'
import type { Viewport } from 'next'
import { Sarabun } from 'next/font/google'

import Header from '@/components/GeminiGen/Header'
import Footer from '@/components/GeminiGen/Footer'

const sarabun = Sarabun({
  subsets: ['thai'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic', ],
  variable: '--font-sarabun',
  display: 'swap',
  preload: true
})

export const metadata: Metadata = {
  title: {
    default: "โรงเรียนบ้านสามแยก อำเภอเกาะจันทร์ | Bansamyaek School",
    template: "%s | โรงเรียนบ้านสามแยก อำเภอเกาะจันทร์"
  },
  description: "โรงเรียนบ้านสามแยก อำเภอเกาะจันทร์ จ.ชลบุรี ขับเคลื่อนด้วยนวัตกรรม ทำโรงเรียนให้เหมือนบ้าน ประสานสัมพันธ์ชุมชน ยกระดับผลการเรียนรู้ สู่ทักษะในอนาคต",
  keywords: ["โรงเรียนบ้านสามแยก อำเภอเกาะจันทร์์", "Bansamyaek School", "โรงเรียนชลบุรี", "การศึกษาออนไลน์"],
  authors: [{ name: "Bansamyaek School" }],
  icons: {
    icon: "/favicon.ico",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "th_TH",
    url: "https://bansamyaek2026-school.vercel.app/",
    siteName: "โรงเรียนบ้านสามแยก อำเภอเกาะจันทร์",
    images: [
      {
        url: "/logo.png", 
        width: 1200,
        height: 630,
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="th">
      <body className="text-gray-800" style={{ fontFamily: sarabun.style.fontFamily }}>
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