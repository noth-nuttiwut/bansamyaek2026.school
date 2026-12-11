// Route entry generated for the bilingual structure; the page lives in views/.
import type { ReactNode } from 'react';
import SiteShell, { siteMetadata, viewport as shellViewport } from '@/views/site-shell';

// Root layout for Thai pages (default language, unprefixed URLs).
export const metadata = siteMetadata('th');
export const viewport = shellViewport;

export default function RootLayout({ children }: { children: ReactNode }) {
  return <SiteShell lang="th">{children}</SiteShell>;
}
