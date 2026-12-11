import { getItaData } from '@/lib/googleDrive';
import { getItaTitle } from '@/lib/constants';
import { notFound } from 'next/navigation';
import ItaDetailContent from '@/components/ita/ItaDetailContent';
import type { Metadata } from 'next';
import { itaMetadata } from '@/lib/seo';
import ItaPageHeader from '@/components/ita/ItaPageHeader';

// Pre-render one page per ITA folder from the Drive data.
export async function generateStaticParams() {
  const data = await getItaData();
  return data.map((item) => ({ id: item.folder_name }));
}

// The root title template appends the school name; the OG image is /ITABanner/B-<code>.jpg.
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  return itaMetadata(id);
}

export default async function ItaDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const group = (await getItaData()).find((item) => item.folder_name === id);
  if (!group) notFound();

  return (
    <div className="min-h-[80vh] bg-surface pb-16">
      <div className="mx-auto mt-10 max-w-7xl px-5 md:px-8">
        <ItaPageHeader
          code={id}
          title={getItaTitle(id)}
          meta={group.files.length > 0 ? `${group.files.length} ไฟล์` : undefined}
        />
        <ItaDetailContent group={group} />
      </div>
    </div>
  );
}
