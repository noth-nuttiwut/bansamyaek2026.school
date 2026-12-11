'use client';

import Link from 'next/link';
import { useLocale } from '@/components/i18n/useLocale';
import { ArrowRight, FileText, LayoutPanelTop } from 'lucide-react';

interface ItaCardProps {
  code: string;
  title: string;
  /** Number of Drive files, or null for an item with its own hand-built page. */
  fileCount: number | null;
}

/** One ITA item on /ita. Takes its accent from the enclosing section (sectionStyle). */
export default function ItaCard({ code, title, fileCount }: ItaCardProps) {
  const { href } = useLocale();
  const isPage = fileCount === null;
  return (
    <Link
      href={href(`/ita/${code}`)}
      className="group flex h-full flex-col gap-2 rounded-xl border border-l-4 border-border border-l-sec bg-surface-raised px-4 py-3.5 transition-colors hover:bg-sec-soft"
    >
      <span className="w-fit min-w-13 rounded-md border border-sec/35 bg-sec-soft px-2 text-center font-heading text-sm font-bold text-sec-text">
        {code}
      </span>
      <h3 className="flex-1 text-base font-semibold leading-snug text-heading">{title}</h3>
      <span className="flex items-center justify-between gap-2 text-sm text-fg-muted">
        <span className="inline-flex items-center gap-1.5">
          {isPage ? (
            <LayoutPanelTop className="h-4 w-4" aria-hidden="true" />
          ) : (
            <FileText className="h-4 w-4" aria-hidden="true" />
          )}
          {isPage ? 'หน้าข้อมูล' : `${fileCount} ไฟล์`}
        </span>
        <span className="inline-flex items-center gap-1 font-heading font-semibold text-sec-text">
          {isPage ? 'ดูข้อมูล' : 'ดูเอกสาร'}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}
