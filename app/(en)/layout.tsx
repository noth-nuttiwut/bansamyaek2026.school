// Route entry generated for the bilingual structure; the page lives in views/.
import type { ReactNode } from 'react';
import SiteShell, { siteMetadata, viewport as shellViewport } from '@/views/site-shell';

// Root layout for English pages under /en.
export const metadata = siteMetadata('en');
export const viewport = shellViewport;

export default function RootLayout({ children }: { children: ReactNode }) {
  return <SiteShell lang="en">{children}</SiteShell>;
}
