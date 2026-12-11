'use client';

import Link from 'next/link';
import { Languages } from 'lucide-react';
import { localizePath } from '@/lib/i18n';
import { useLocale } from './useLocale';

/** Notice on English pages whose content is Thai-only, linking to the same page in Thai. */
export default function ThaiOnlyNotice({ note, linkLabel }: { note: string; linkLabel: string }) {
  const { path } = useLocale();
  return (
    <div className="border-b border-border bg-gold-soft">
      <p className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-2 gap-y-1 px-5 py-3 text-sm text-gold-text md:px-8">
        <Languages className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{note}</span>
        <Link href={localizePath('th', path)} hrefLang="th" className="font-semibold underline underline-offset-4">
          {linkLabel}
        </Link>
      </p>
    </div>
  );
}
