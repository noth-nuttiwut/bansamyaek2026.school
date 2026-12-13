import type { ReactNode } from 'react';
import Link from 'next/link';

interface Crumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  crumbs: Crumb[];
  breadcrumbLabel: string;
  kicker: string;
  title: ReactNode;
  /** Language of the title when it differs from the page (album and staff names are Thai). */
  titleLang?: string;
  /** Smaller title for long official names (announcement titles). */
  compact?: boolean;
  children?: ReactNode;
}

/** Navy page header of the gallery and staff pages: breadcrumb, kicker, h1 and a short line. */
export default function PageHero({ crumbs, breadcrumbLabel, kicker, title, titleLang, compact = false, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-surface-inverse text-on-inverse">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1/2 -right-[10%] -z-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgb(var(--rgb-glow-a)/0.5),transparent_65%)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2/3 -left-[8%] -z-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgb(var(--rgb-glow-b)/0.22),transparent_65%)]"
      />
      <div className="mx-auto max-w-7xl px-5 pt-10 pb-12 md:px-8 md:pt-14 md:pb-16">
        <nav aria-label={breadcrumbLabel} className="mb-6 text-sm text-on-inverse-muted">
          <ol className="flex flex-wrap items-center gap-2">
            {crumbs.map((crumb, i) => (
              <li key={crumb.label} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">›</span>}
                {crumb.href ? (
                  <Link href={crumb.href} className="underline underline-offset-4 hover:text-white">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="mb-1.5 flex items-center gap-2 font-heading text-sm font-semibold text-band-accent">
          <span className="h-0.5 w-6 rounded-full bg-current" aria-hidden="true" />
          {kicker}
        </p>
        <h1
          lang={titleLang}
          className={`font-bold text-white ${compact ? 'max-w-[48ch] text-[clamp(1.5rem,3.2vw,2.25rem)] leading-[1.35]' : 'text-[clamp(2rem,4.6vw,3rem)] leading-[1.2]'}`}
        >
          {title}
        </h1>
        {children}
      </div>
    </section>
  );
}
