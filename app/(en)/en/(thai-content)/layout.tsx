// Route entry generated for the bilingual structure; the page lives in views/.
import type { ReactNode } from 'react';
import ThaiContentInEnglish from '@/views/thai-content';

// English chrome around pages whose content is Thai-only (see views/thai-content.tsx).
export default function Layout({ children }: { children: ReactNode }) {
  return <ThaiContentInEnglish>{children}</ThaiContentInEnglish>;
}
