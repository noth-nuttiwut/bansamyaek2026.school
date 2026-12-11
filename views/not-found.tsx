import Link from 'next/link';
import type { Metadata } from 'next';
import { buttonStyles } from '@/components/ui/buttonStyles';
import { getDictionary } from '@/dictionaries';
import { localizePath, type Locale } from '@/lib/i18n';

export function metadata(lang: Locale): Metadata {
  return { title: getDictionary(lang).notFound.title };
}

export default function NotFoundView({ lang }: { lang: Locale }) {
  const { notFound } = getDictionary(lang);

  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-surface px-6 py-24">
      <div className="max-w-xl text-center">
        <p className="mb-4 font-heading text-sm font-bold tracking-widest text-accent-text">404</p>
        <h1 className="mb-4 text-3xl font-bold text-heading md:text-4xl">{notFound.title}</h1>
        <p className="mb-10 leading-relaxed text-fg-muted">{notFound.text}</p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href={localizePath(lang, '/')} className={buttonStyles('primary')}>
            {notFound.home}
          </Link>
          <Link href={localizePath(lang, '/ita')} className={buttonStyles('outline')}>
            {notFound.ita}
          </Link>
        </div>
      </div>
    </div>
  );
}
