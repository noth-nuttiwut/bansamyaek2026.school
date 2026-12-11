import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';

/** Page header shared by every ITA/OIT item page: O-code chip, page h1 and a link back to /ita. */
export default function ItaPageHeader({ code, title }: { code: string; title: string }) {
  return (
    <div className="mb-12 flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end">
      <div>
        <p className="mb-4 inline-flex min-w-14 justify-center rounded-md bg-primary px-3 py-1 font-heading text-sm font-bold text-primary-fg">
          {code}
        </p>
        <h1 className="text-3xl font-bold leading-tight text-heading lg:text-4xl">{title}</h1>
      </div>
      <Link
        href="/ita"
        className="flex items-center gap-1 whitespace-nowrap font-heading font-semibold text-brand underline-offset-4 hover:underline"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        กลับหน้าหลัก ITA
      </Link>
    </div>
  );
}
