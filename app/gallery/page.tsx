
import { getGalleryUrls } from '@/libs/getGoogleDriveData';
import GalleryViewer from '@/components/GeminiGen/GalleryPage/GalleryViewer';
import { pageMetadata } from '@/libs/seo';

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