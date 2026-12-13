import Link from 'next/link';
import { ArrowRight, FileImage, FileText } from 'lucide-react';

export interface AnnouncementRowData {
  href: string;
  title: string;
  /** ISO date for <time>, and the same date formatted for display. */
  date: string;
  dateLabel: string;
  category: string;
  kind: 'pdf' | 'image' | 'other';
  kindLabel: string;
}

/** One announcement in a list: file icon, Thai title, category, date and file type. */
export default function AnnouncementRow({ item, compact = false }: { item: AnnouncementRowData; compact?: boolean }) {
  const Icon = item.kind === 'image' ? FileImage : FileText;
  return (
    <Link
      href={item.href}
      className={`group flex items-center rounded-xl border border-border bg-surface-raised transition-colors hover:border-brand ${
        compact ? 'gap-3 px-3 py-2.5' : 'gap-4 px-4 py-3.5'
      }`}
    >
      <span
        className={`inline-flex shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand ${compact ? 'h-8 w-8' : 'h-10 w-10'}`}
      >
        <Icon className={compact ? 'h-4 w-4' : 'h-5 w-5'} aria-hidden="true" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span
          lang="th"
          className={`font-semibold leading-snug text-heading group-hover:text-brand ${compact ? 'line-clamp-2 text-[0.95rem]' : ''}`}
        >
          {item.title}
        </span>
        <span className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 text-fg-muted ${compact ? 'text-xs' : 'text-sm'}`}>
          {item.category && (
            <span lang="th" className="rounded-md bg-gold-soft px-2 py-px font-heading font-bold text-gold-text">
              {item.category}
            </span>
          )}
          <time dateTime={item.date}>{item.dateLabel}</time>
          <span>{item.kindLabel}</span>
        </span>
      </span>
      <ArrowRight className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
    </Link>
  );
}
