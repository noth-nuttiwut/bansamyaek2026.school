import type { ReactNode } from 'react';
import Link from 'next/link';

interface Crumb {
  label: string;
  href?: string;
}

interface GalleryHeroProps {
  crumbs: Crumb[];
  breadcrumbLabel: string;
  kicker: string;
  title: ReactNode;
  /** Language of the title when it differs from the page (album names are Thai). */
  titleLang?: string;
  children?: ReactNode;
}

/** Navy page header shared by /gallery and the album pages: breadcrumb, kicker, h1 and a short line. */
export default function GalleryHero({ crumbs, breadcrumbLabel, kicker, title, titleLang, children }: GalleryHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-surface-inverse text-on-inverse">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-1/2 -right-[10%] -z-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgb(28_61_187/0.5),transparent_65%)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2/3 -left-[8%] -z-10 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgb(208_57_156/0.22),transparent_65%)]"
      />
      <div className="mx-auto max-w-7xl px-5 pt-10 pb-12 md:px-8 md:pt-14 md:pb-16">
        <nav aria-label={breadcrumbLabel} className="mb-6 text-sm text-navy-200">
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
        <p className="mb-1.5 flex items-center gap-2 font-heading text-sm font-semibold text-pink-300">
          <span className="h-0.5 w-6 rounded-full bg-current" aria-hidden="true" />
          {kicker}
        </p>
        <h1 lang={titleLang} className="text-[clamp(2rem,4.6vw,3rem)] font-bold leading-[1.2] text-white">
          {title}
        </h1>
        {children}
      </div>
    </section>
  );
}
