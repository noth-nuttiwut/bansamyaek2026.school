
import { getGalleryUrls } from '@/lib/googleDrive';
import GalleryViewer from '@/components/gallery/GalleryViewer';
import { pageMetadata } from '@/lib/seo';
import type { Locale } from '@/lib/i18n';

export const metadata = (lang: Locale) => pageMetadata(lang, {
  title: { th: 'ภาพกิจกรรม', en: 'Activity gallery' },
  description: 'ประมวลภาพกิจกรรมของโรงเรียนบ้านสามแยก อำเภอเกาะจันทร์ จังหวัดชลบุรี',
  path: '/gallery',
});

export default async function GalleryPage() {
  const folderData = await getGalleryUrls();
  
  if (!folderData || folderData.length === 0) {
    return <div>No data available</div>;
  }

  return (
    <>
      <GalleryViewer folderData={folderData} />
    </>
  );
}