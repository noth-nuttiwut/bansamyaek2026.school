import Link from 'next/link';
import { ArrowRight, BarChart3, BookOpen, Wallet, Zap } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { itaMetadata } from '@/lib/seo';
import ItaPageHeader from '@/components/ita/ItaPageHeader';
import type { Locale } from '@/lib/i18n';

export const metadata = (lang: Locale) => itaMetadata(lang, 'O18');

const services = [
  { title: 'AMSS++', desc: 'ระบบสนับสนุนการบริหารจัดการสำนักงานเขตพื้นที่การศึกษา', Icon: BarChart3, url: SITE_CONFIG.social.amss },
  { title: 'E-Money', desc: 'ระบบ E-Money', Icon: Wallet, url: SITE_CONFIG.social.emoney },
  { title: 'E-Learning', desc: 'ระบบการเรียนการสอนออนไลน์', Icon: BookOpen, url: '/e-learning' },
];

export default function O18Page({ lang }: { lang: Locale }) {
  return (
    <div className="min-h-[70vh] bg-surface pb-16">
      <div className="mx-auto mt-12 max-w-5xl px-5 md:px-8">
        <ItaPageHeader lang={lang} code="O18" title="E-Service" />
        <section className="space-y-8">
          <div className="flex flex-col items-center gap-6 rounded-2xl border border-border bg-surface-raised p-8 shadow-card md:flex-row">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-fg">
              <Zap className="h-8 w-8" aria-hidden="true" />
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-bold text-heading md:text-3xl">E-Service Portal</h2>
              <p className="font-medium text-fg-muted">เข้าถึงบริการทางการศึกษาออนไลน์ได้ทุกที่ ทุกเวลา</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {services.map(({ title, desc, Icon, url }) => {
              const isExternal = url.startsWith('http');
              return (
                <Link
                  key={title}
                  href={url}
                  {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group flex items-center gap-5 rounded-2xl border border-border bg-surface-raised p-7 shadow-card transition-shadow hover:shadow-raised"
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <span className="flex-grow">
                    <span className="block font-heading text-xl font-bold text-heading transition-colors group-hover:text-brand">{title}</span>
                    <span className="block text-sm text-fg-muted">
                      {desc}
                      {isExternal && <span className="sr-only"> (เปิดในแท็บใหม่)</span>}
                    </span>
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-border-strong transition-colors group-hover:text-accent-text" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
