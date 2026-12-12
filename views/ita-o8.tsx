import { itaMetadata } from '@/lib/seo';
import ItaPageHeader from '@/components/ita/ItaPageHeader';
import type { Locale } from '@/lib/i18n';

export const metadata = (lang: Locale) => itaMetadata(lang, 'O8');

const FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLScK8lEpJIA1eps9Qt-p9cEdvxsYerkS5nQcBa6_wGnDSLW9Ig/viewform";

export default function O8Page({ lang }: { lang: Locale }) {
  return (
    <div className="bg-surface pb-16">
      <div className="mx-auto mt-12 max-w-5xl px-5 md:px-8">
        <ItaPageHeader lang={lang} code="O8" title="Q&A ถาม-ตอบ" />
        <section className="space-y-8">
          <div className="rounded-2xl bg-gradient-to-r from-band-from to-band-mid p-10 text-white">
            <h2 className="mb-3 text-3xl font-bold">Q&A ถาม-ตอบ</h2>
            <p className="text-on-inverse">ช่องทางสอบถามข้อมูลและคำถามที่พบบ่อยสำหรับผู้ปกครองและนักเรียน</p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <iframe
                title="แบบฟอร์มถาม-ตอบ (Google Forms)"
                src={`${FORM_URL}?embedded=true`}
                width="100%"
                className="h-[70vh] w-full rounded-2xl border border-border bg-white"
              ></iframe>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl border border-border bg-surface-raised p-7 shadow-card">
                <h3 className="mb-3 text-lg font-bold text-heading">มีข้อสงสัยเพิ่มเติม?</h3>
                <p className="mb-6 text-sm text-fg-muted">สามารถส่งคำถามถึงโรงเรียนได้โดยตรงผ่านระบบออนไลน์</p>
                <a
                  href={FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full rounded-lg bg-accent py-3 text-center font-heading font-semibold text-accent-fg transition-colors hover:bg-accent-hover"
                >
                  ตั้งคำถามใหม่ ↗<span className="sr-only"> (เปิดแบบฟอร์มในแท็บใหม่)</span>
                </a>
              </div>

              <div className="rounded-2xl bg-surface-inverse p-7 text-white">
                <h3 className="mb-2 font-bold">เวลาทำการเจ้าหน้าที่</h3>
                <p className="text-sm leading-relaxed text-on-inverse-muted">จันทร์ - ศุกร์: 08.30 - 16.30 น.<br />ยกเว้นวันหยุดนักขัตฤกษ์</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
