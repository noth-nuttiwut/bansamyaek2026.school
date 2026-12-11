import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, FileText } from 'lucide-react';
import { LATEST_PROCUREMENT_ANNOUNCEMENT as announcement } from '@/libs/announcements';

// th-TH uses the Buddhist calendar by default, e.g. "9 ธันวาคม 2569".
const thaiDateFormatter = new Intl.DateTimeFormat('th-TH', {
  dateStyle: 'long',
  timeZone: 'Asia/Bangkok',
});

export default function ProcurementAnnouncement() {
  const publishedDate = thaiDateFormatter.format(new Date(announcement.publishedAt));
  const pageCount = announcement.pages.length;

  return (
    <section aria-labelledby="procurement-announcement-heading" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="inline-flex items-center gap-2 text-orange-700 font-bold text-sm mb-3">
            <FileText size={18} aria-hidden="true" />
            การจัดซื้อจัดจ้าง
          </p>
          <h2
            id="procurement-announcement-heading"
            className="text-3xl font-extrabold text-gray-900 mb-4"
          >
            ประกาศจัดซื้อจัดจ้างล่าสุด
          </h2>
          <p className="text-gray-700 max-w-3xl mx-auto leading-relaxed">{announcement.title}</p>
          <p className="text-sm text-gray-600 mt-2">
            ประกาศ ณ วันที่ <time dateTime={announcement.publishedAt}>{publishedDate}</time>
          </p>
        </div>

        <ul className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
          {announcement.pages.map((page, index) => (
            <li key={page.image.src}>
              <a
                href={page.image.src}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-white rounded-3xl border border-stone-200 shadow-sm p-3 transition-shadow hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-500/50"
              >
                <Image
                  src={page.image}
                  alt={page.alt}
                  placeholder="blur"
                  sizes="(max-width: 768px) calc(100vw - 4rem), 480px"
                  className="w-full h-auto rounded-2xl border border-stone-100"
                />
                <span className="mt-3 mb-1 flex items-center justify-center gap-2 text-sm font-semibold text-gray-700 group-hover:text-orange-700">
                  หน้า {index + 1} จาก {pageCount} · เปิดภาพขนาดเต็ม
                  <ExternalLink size={16} aria-hidden="true" />
                  <span className="sr-only">(เปิดในแท็บใหม่)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-semibold">
          <Link href="/ita/O19" className="text-orange-700 underline-offset-4 hover:underline">
            แผนการจัดซื้อจัดจ้างทั้งหมด (ITA O19)
          </Link>
          <Link href="/ita/O20" className="text-orange-700 underline-offset-4 hover:underline">
            ประกาศเกี่ยวกับการจัดซื้อจัดจ้างทั้งหมด (ITA O20)
          </Link>
        </div>
      </div>
    </section>
  );
}
