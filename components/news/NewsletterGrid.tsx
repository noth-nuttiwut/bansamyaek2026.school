import Image from 'next/image';
import Link from 'next/link';
import { driveImageUrl } from '@/lib/driveFiles';
import type { Newsletter } from '@/lib/newsletters';

/**
 * Newsletter issues ("สารบ้านสามแยก" infographics) as portrait thumbnails linking to the ITA O7 page,
 * where every issue opens full size.
 */
export default function NewsletterGrid({
  issues,
  href,
  className,
  sizes,
}: {
  issues: Newsletter[];
  href: string;
  /** Grid columns for the context, e.g. "grid-cols-2 sm:grid-cols-4". */
  className: string;
  sizes: string;
}) {
  return (
    <ul className={`grid gap-3 md:gap-4 ${className}`}>
      {issues.map(({ file, issue, title }) => (
        <li key={file.url}>
          <Link
            href={href}
            className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface-raised shadow-card transition-colors hover:border-brand"
          >
            <span className="relative block aspect-[3/4] bg-surface-sunken">
              <Image src={driveImageUrl(file.url, 600)} alt="" fill sizes={sizes} className="object-cover object-top" />
            </span>
            <span lang="th" className="flex flex-1 flex-col gap-0.5 p-3">
              {issue && <span className="font-heading text-xs font-semibold text-accent-text">{issue}</span>}
              <span className="text-sm font-semibold leading-snug text-fg group-hover:text-brand">{title}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
