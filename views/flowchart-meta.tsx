import { pageMetadata } from '@/lib/seo';
import type { Locale } from '@/lib/i18n';

// The page itself is a Client Component (Ruffle player), so its metadata lives in this module.
export const metadata = (lang: Locale) => pageMetadata(lang, {
  title: { th: 'นวัตกรรมเรื่อง FlowChart', en: 'Flowchart learning innovation' },
  description: 'สื่อการสอนนวัตกรรมเรื่อง FlowChart สำหรับนักเรียนโรงเรียนบ้านสามแยก',
  path: '/e-learning/flowchart',
});
