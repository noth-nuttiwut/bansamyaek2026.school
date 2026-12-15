"use client";
import { useRef, useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import Logo from '@/public/logo.png';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { useLocale } from '@/components/i18n/useLocale';
import type { Dictionary } from '@/dictionaries';
import { localizePath, type Locale } from '@/lib/i18n';

type NavKey = keyof Dictionary['nav'];

// Unprefixed paths; localizePath adds /en for English.
const MENU: { key: NavKey; path: string }[] = [
  { key: 'home', path: '/' },
  { key: 'about', path: '/about' },
  { key: 'news', path: '/news' },
  { key: 'announcements', path: '/announcements' },
  { key: 'staff', path: '/staff-gallery' },
  { key: 'ita', path: '/ita' },
  { key: 'gallery', path: '/gallery' },
  { key: 'eLearning', path: '/e-learning' },
  { key: 'contact', path: '/#contact' },
];

interface HeaderProps {
  lang: Locale;
  header: Dictionary['header'];
  nav: Dictionary['nav'];
  common: Dictionary['common'];
}

export default function Header({ lang, header, nav, common }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { path: currentPath } = useLocale();

  // "ITA" stays active on item pages except O7 (the newsletter), which belongs to "News".
  const isActive = (path: string) => {
    if (path === '/#contact') return false;
    if (path === '/news') return currentPath === '/news' || currentPath === '/ita/O7';
    if (path === '/ita') return currentPath === '/ita' || (currentPath.startsWith('/ita/') && currentPath !== '/ita/O7');
    if (path === '/' ) return currentPath === '/';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };

  const desktopItem = (active: boolean) =>
    `rounded-lg px-3 py-2 font-heading text-[0.95rem] font-semibold transition-colors ${
      active ? 'text-heading shadow-[inset_0_-3px_0_var(--color-mark)]' : 'text-fg-muted hover:bg-brand-soft hover:text-brand'
    }`;

  const mobileItem = (active: boolean) =>
    `block rounded-lg px-4 py-3 font-heading font-semibold transition-colors ${
      active ? 'bg-brand-soft text-brand-soft-fg' : 'text-fg hover:bg-brand-soft'
    }`;

  // Disclosure menu: Escape closes it and returns focus to the toggle button.
  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (isOpen && event.key === 'Escape') {
      setIsOpen(false);
      toggleRef.current?.focus();
    }
  };

  const themeLabels = { toDark: header.toDark, toLight: header.toLight, darkTitle: header.darkTitle, lightTitle: header.lightTitle };

  return (
    <header onKeyDown={onKeyDown} className="sticky top-0 z-50 border-b border-border bg-surface-raised/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <Link href={localizePath(lang, '/')} className="flex min-w-0 items-center gap-3 rounded-lg">
          <Image src={Logo} alt={common.logoAlt} width={48} height={48} className="shrink-0 object-contain" priority />
          <span className="min-w-0">
            <span className="block font-heading text-lg font-bold leading-tight text-heading md:text-xl">{common.schoolName}</span>
            <span lang={lang === 'th' ? 'en' : 'th'} className="block text-sm leading-tight text-fg-muted">
              {common.schoolNameAlt}
            </span>
          </span>
        </Link>

        <nav aria-label={header.navLabel} className="hidden items-center gap-1 xl:flex">
          {MENU.map(({ key, path }) => {
            const active = isActive(path);
            return (
              <Link key={key} href={localizePath(lang, path)} className={desktopItem(active)} aria-current={active ? 'page' : undefined}>
                {nav[key]}
              </Link>
            );
          })}
          <ThemeToggle labels={themeLabels} className="ml-2" />
        </nav>

        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle labels={themeLabels} />
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? header.closeMenu : header.openMenu}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border text-heading"
          >
            {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav id="mobile-menu" aria-label={header.navLabel} className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-border bg-surface-raised p-4 xl:hidden">
          <ul className="grid gap-1 sm:grid-cols-2">
            {MENU.map(({ key, path }) => {
              const active = isActive(path);
              return (
                <li key={key}>
                  <Link
                    href={localizePath(lang, path)}
                    onClick={() => setIsOpen(false)}
                    className={mobileItem(active)}
                    aria-current={active ? 'page' : undefined}
                  >
                    {nav[key]}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
