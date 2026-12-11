import { pageMetadata } from '@/libs/seo';

// The page itself is a Client Component (Ruffle player), so its metadata lives here.
export const metadata = pageMetadata({
  title: 'นวัตกรรมเรื่อง FlowChart',
  description: 'สื่อการสอนนวัตกรรมเรื่อง FlowChart สำหรับนักเรียนโรงเรียนบ้านสามแยก',
  path: '/e-learning/flowchart',
});

export default function FlowchartLayout({ children }: { children: React.ReactNode }) {
  return children;
}
