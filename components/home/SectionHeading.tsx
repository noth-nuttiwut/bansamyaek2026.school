import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface SectionHeadingProps {
  id: string;
  kicker: string;
  title: string;
  more?: { href: string; label: string };
}

/** Kicker (short pink rule + label), h2 and an optional "view all" link, per DESIGN_SYSTEM.md. */
export default function SectionHeading({ id, kicker, title, more }: SectionHeadingProps) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="mb-1.5 flex items-center gap-2 font-heading text-sm font-semibold text-accent-text">
          <span className="h-0.5 w-6 rounded-full bg-accent" aria-hidden="true" />
          {kicker}
        </p>
        <h2 id={id} className="text-[clamp(1.6rem,3vw,2.1rem)] font-bold leading-tight text-heading">
          {title}
        </h2>
      </div>
      {more && (
        <Link
          href={more.href}
          className="inline-flex min-h-11 items-center gap-1.5 font-heading font-semibold text-brand underline-offset-4 hover:underline"
        >
          {more.label}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
