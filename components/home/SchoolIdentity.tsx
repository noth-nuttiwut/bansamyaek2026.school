import Link from 'next/link';
import { BookOpen, Building2, Eye, FileText, GraduationCap, Users, Wallet, type LucideIcon } from 'lucide-react';
import SectionHeading from '@/components/home/SectionHeading';
import type { Dictionary } from '@/dictionaries';
import { localizePath, type Locale } from '@/lib/i18n';

// Official documents already linked from /about (unchanged URLs).
const HISTORY_PDF = 'https://drive.google.com/file/d/1U5LdJd9xbfVaCs4AOShyqxjCwvGo7mtb/view?usp=drive_link';
const VISION_PDF = 'https://drive.google.com/file/d/1J0CxquARL6pkzXKjnsVplJ72b7dMuXeC/view?usp=drive_link';

type DeptKey = keyof Dictionary['home']['about']['departments'];
const DEPARTMENTS: { key: DeptKey; Icon: LucideIcon; slug: string }[] = [
  { key: 'academic', Icon: BookOpen, slug: 'academic-affairs-administration' },
  { key: 'budget', Icon: Wallet, slug: 'budget-finance-administration' },
  { key: 'personnel', Icon: Users, slug: 'personnel-administration' },
  { key: 'general', Icon: Building2, slug: 'general-administration' },
];

const card = 'flex flex-col rounded-2xl border border-border bg-surface-raised p-6 shadow-card';
const iconBox = 'flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand';

export default function SchoolIdentity({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const { about } = dict.home;
  const docs = [
    { title: about.visionTitle, text: about.visionText, url: VISION_PDF, Icon: Eye },
    { title: about.historyTitle, text: about.historyText, url: HISTORY_PDF, Icon: FileText },
  ];

  return (
    <section aria-labelledby="about-title" className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
      <SectionHeading id="about-title" kicker={about.kicker} title={about.title} />

      <div className="grid gap-4 md:grid-cols-3">
        <article className={`${card} border-t-4 border-t-accent`}>
          <span className={iconBox}>
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </span>
          <h3 className="mt-4 text-lg font-bold text-heading">{about.levelsTitle}</h3>
          <p className="mt-1 font-heading text-2xl font-bold text-accent-text">{about.levelsValue}</p>
          <p className="mt-1 text-fg-muted">{about.levelsText}</p>
        </article>

        {docs.map(({ title, text, url, Icon }) => (
          <article key={url} className={card}>
            <span className={iconBox}>
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-heading">{title}</h3>
            <p className="mt-1 flex-1 text-fg-muted">{text}</p>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-11 items-center gap-2 self-start rounded-lg border border-border-strong bg-surface-raised px-4 py-2 font-heading text-sm font-semibold text-brand transition-colors hover:bg-brand-soft"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              {about.openPdf}
              <span className="sr-only">
                {title} {dict.common.newTab}
              </span>
            </a>
          </article>
        ))}
      </div>

      <h3 className="mt-12 mb-4 font-heading text-lg font-bold text-heading">{about.departmentsTitle}</h3>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {DEPARTMENTS.map(({ key, Icon, slug }) => (
          <li key={key}>
            <Link
              href={localizePath(lang, `/staff/${slug}`)}
              className="flex h-full items-center gap-3 rounded-xl border border-border bg-surface-raised p-4 transition-colors hover:border-brand"
            >
              <span className={`${iconBox} shrink-0`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-heading font-bold leading-snug text-heading">{about.departments[key].title}</span>
                <span className="block text-sm text-fg-muted">{about.departments[key].text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
