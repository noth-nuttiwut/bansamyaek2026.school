"use client";
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import Logo from '@/public/logo.png';
import ThemeToggle from '@/components/ui/ThemeToggle';

const menuItems = [
  { name: 'หน้าแรก', href: '/' },
  { name: 'ทำเนียบบุคลากร', href: '/staff-gallery' },
  { name: 'ITA', href: '/ita' },
  { name: 'ภาพกิจกรรม', href: '/gallery' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (path: string) => pathname === path;

  const navItemStyle = (path: string) =>
    `font-heading font-semibold px-3 py-2 transition-colors ${
      isActive(path)
        ? 'text-heading shadow-[inset_0_-3px_0_var(--color-pink-500)]'
        : 'text-fg-muted hover:text-brand'
    }`;

  const mobileItemStyle = (path: string) =>
    `block font-heading font-semibold rounded-lg px-4 py-3 transition-colors ${
      isActive(path) ? 'bg-brand-soft text-brand-soft-fg' : 'text-fg hover:bg-brand-soft'
    }`;

  return (
    <nav aria-label="เมนูหลัก" className="sticky top-0 z-50 border-b border-border bg-surface-raised/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
        <Link href="/" className="flex items-center gap-3 rounded-lg">
          <Image src={Logo} alt="ตราสัญลักษณ์โรงเรียนบ้านสามแยก" width={48} height={48} className="object-contain" />
          <div>
            <p className="font-heading text-lg font-bold leading-tight text-heading md:text-xl">โรงเรียนบ้านสามแยก</p>
            <p className="text-sm leading-tight text-fg-muted">Bansamyaek School</p>
          </div>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={navItemStyle(item.href)}
              aria-current={isActive(item.href) ? 'page' : undefined}
            >
              {item.name}
            </Link>
          ))}
          <ThemeToggle className="ml-2" />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border text-heading"
          >
            {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div id="mobile-menu" className="space-y-1 border-t border-border bg-surface-raised p-4 md:hidden">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={mobileItemStyle(item.href)}
              aria-current={isActive(item.href) ? 'page' : undefined}
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="/ita/O5"
            onClick={() => setIsOpen(false)}
            className="mt-3 block w-full rounded-lg bg-primary py-3 text-center font-heading font-semibold text-primary-fg hover:bg-primary-hover"
          >
            ติดต่อเรา
          </Link>
        </div>
      )}
    </nav>
  );
}
