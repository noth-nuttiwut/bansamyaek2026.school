
import { getGalleryUrls } from '@/lib/googleDrive';
import GalleryViewer from '@/components/gallery/GalleryViewer';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'ภาพกิจกรรม',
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