import { getItaData } from '@/libs/getGoogleDriveData';
import { getItaTitle } from '@/libs/constants';
import { notFound } from 'next/navigation';
import ItaDetailContent from '@/components/GeminiGen/Ita/ItaDetailContent';
import type { Metadata } from 'next';
import { itaMetadata } from '@/libs/seo';
import ItaPageHeader from '@/components/ui/ItaPageHeader';

// 1. กำหนดการสร้างหน้า Static ไว้ล่วงหน้า (SSG)
export async function generateStaticParams() {
  const data = await getItaData();
  return data.map((item) => ({
    id: item.folder_name,
  }));
}


// ฟังก์ชันสำหรับสร้าง Metadata ตามรหัส O
// Title no longer repeats the school name (the root title template appends it);
// the OG image now points at /ITABanner/B-Ox.jpg (was an unresolvable "@/public/..." string).
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  return itaMetadata(id);
}


export default async function ItaDetailPage({ params }: { params: { id: string } }) {

  const { id } = await params;

      
  const allData = await getItaData();
  
  // ค้นหาข้อมูลกลุ่มที่ตรงกับรหัส Ox
  const group = allData.find((item) => item.folder_name === id);
  

  if (!group) {
    notFound();
  }

  const title = getItaTitle(id);

  return (
    <div className="min-h-[80vh] bg-surface pb-16">
      <div className="max-w-5xl mx-auto px-5 md:px-8 mt-12">
        {/* ส่วน Header ของเนื้อหา */}
        <ItaPageHeader code={id} title={title} />

        
        
        <ItaDetailContent group={group} />
        

      </div>
    </div>
  );
}