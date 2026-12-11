import { ArrowRight, Facebook, Youtube } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { itaMetadata } from '@/lib/seo';
import ItaPageHeader from '@/components/ita/ItaPageHeader';
import type { Locale } from '@/lib/i18n';

export const metadata = (lang: Locale) => itaMetadata(lang, 'O9');

const socialChannels = [
  { name: 'FB บ้านสามแยก', url: SITE_CONFIG.social.facebook, Icon: Facebook, desc: 'ติดตามข่าวสารและกิจกรรมรายวัน' },
  { name: 'YouTube', url: SITE_CONFIG.social.youtube, Icon: Youtube, desc: 'ชมวิดีโอกิจกรรมและการเรียนการสอน' },
  { name: 'FB สพป.ชลบุรี เขต2', url: SITE_CONFIG.social.fbChon2, Icon: Facebook, desc: 'ติดตามข่าวสารและกิจกรรมรายวัน' },
];

export default function O9Page({ lang }: { lang: Locale }) {
  return (
    <div className="min-h-[80vh] bg-surface pb-16">
      <div className="mx-auto mt-12 max-w-5xl px-5 md:px-8">
        <ItaPageHeader lang={lang} code="O9" title="Social Network" />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {socialChannels.map(({ name, url, Icon, desc }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-2xl border border-border bg-surface-raised p-8 shadow-card transition-shadow hover:shadow-raised"
            >
              <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Icon className="h-7 w-7" aria-hidden="true" />
              </span>
              <span className="mb-1 font-heading text-xl font-bold text-heading">{name}</span>
              <span className="mb-6 flex-grow text-sm leading-relaxed text-fg-muted">{desc}</span>
              <span className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-brand">
                Visit Channel <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                <span className="sr-only">(เปิดในแท็บใหม่)</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
