import { SITE_CONFIG } from '@/lib/siteConfig';
import { MapPin, Phone, Mail, Globe, Facebook } from 'lucide-react';
import { itaMetadata } from '@/lib/seo';
import ItaPageHeader from '@/components/ita/ItaPageHeader';
import type { Locale } from '@/lib/i18n';

export const metadata = (lang: Locale) => itaMetadata(lang, 'O5');

const contacts = [
  { Icon: MapPin, label: "ที่อยู่สถานศึกษา", value: SITE_CONFIG.contact.address },
  { Icon: Phone, label: "เบอร์โทรศัพท์", value: SITE_CONFIG.contact.phone },
  { Icon: Mail, label: "อีเมลติดต่อ", value: SITE_CONFIG.contact.email },
];

export default function PageO5({ lang }: { lang: Locale }) {
  return (
    <div className="min-h-[70vh] bg-surface">
      <div className="mx-auto mt-12 max-w-5xl px-5 md:px-8">
        <ItaPageHeader lang={lang} code="O5" title="ข้อมูลการติดต่อ" />
        <section className="py-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-border bg-surface-raised p-8 shadow-card">
                <h2 className="mb-8 flex items-center gap-3 text-2xl font-bold text-heading">
                  <span aria-hidden="true" className="h-8 w-1.5 rounded-full bg-pink-500" />
                  ช่องทางการติดต่อ
                </h2>

                <div className="space-y-6">
                  {contacts.map(({ Icon, label, value }) => (
                    <div key={label} className="flex gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="mb-1 text-sm font-semibold text-fg-muted">{label}</p>
                        <p className="break-words font-semibold leading-relaxed text-fg">{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-2xl bg-surface-inverse p-7 text-white">
                <div>
                  <p className="mb-1 font-heading text-xs font-semibold uppercase tracking-widest text-pink-300">Social Connect</p>
                  <h2 className="text-lg font-bold">ติดตามความเคลื่อนไหว</h2>
                </div>
                <a
                  href={SITE_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook โรงเรียนบ้านสามแยก (เปิดในแท็บใหม่)"
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 transition-colors hover:bg-pink-600"
                >
                  <Facebook size={20} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="relative min-h-[420px] lg:col-span-7 lg:min-h-full">
              <div className="absolute inset-0 overflow-hidden rounded-2xl border border-border shadow-card">
                <iframe
                  title="แผนที่ตั้งโรงเรียนบ้านสามแยก (Google Maps)"
                  src={SITE_CONFIG.contact.mapUrl}
                  className="h-full w-full"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                ></iframe>

                <div className="absolute bottom-6 left-6 max-w-xs rounded-xl border border-border bg-surface-raised/95 p-5 shadow-raised backdrop-blur-md">
                  <div className="mb-2 flex items-center gap-2">
                    <Globe className="text-brand" size={20} aria-hidden="true" />
                    <span className="font-heading font-bold text-heading">พิกัดโรงเรียน</span>
                  </div>
                  <p className="text-sm leading-relaxed text-fg-muted">
                    ตั้งอยู่ในเขตอำเภอเกาะจันทร์ เดินทางสะดวกผ่านถนนหลักชุมชน
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
