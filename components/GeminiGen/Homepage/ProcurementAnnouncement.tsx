import Image from 'next/image';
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
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="mb-12 text-center">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-gold-soft px-3 py-1 font-heading text-sm font-semibold text-gold-text">
            <FileText size={16} aria-hidden="true" />
            การจัดซื้อจัดจ้าง
          </p>
          <h2 id="procurement-announcement-heading" className="mb-4 text-3xl font-bold text-heading">
            ประกาศจัดซื้อจัดจ้างล่าสุด
          </h2>
          <p className="mx-auto max-w-3xl leading-relaxed text-fg">{announcement.title}</p>
          <p className="mt-2 text-sm text-fg-muted">
            ประกาศ ณ วันที่ <time dateTime={announcement.publishedAt}>{publishedDate}</time>
          </p>
        </div>

        <ul className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          {announcement.pages.map((page, index) => (
            <li key={page.image.src}>
              <a
                href={page.image.src}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-border bg-surface-raised p-3 shadow-card transition-shadow hover:shadow-raised"
              >
                <Image
                  src={page.image}
                  alt={page.alt}
                  placeholder="blur"
                  sizes="(max-width: 768px) calc(100vw - 4rem), 480px"
                  className="h-auto w-full rounded-xl border border-border"
                />
                <span className="mt-3 mb-1 flex items-center justify-center gap-2 text-sm font-semibold text-fg group-hover:text-brand">
                  หน้า {index + 1} จาก {pageCount} · เปิดภาพขนาดเต็ม
                  <ExternalLink size={16} aria-hidden="true" />
                  <span className="sr-only">(เปิดในแท็บใหม่)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
