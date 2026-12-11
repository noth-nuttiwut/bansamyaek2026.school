import { getItaData } from '@/libs/getGoogleDriveData';
import ItaSearchFilter from '@/components/GeminiGen/Ita/GetItaSearchFilter';
import { pageMetadata } from '@/libs/seo';

export const metadata = pageMetadata({
  title: 'ITA แบบตรวจการเปิดเผยข้อมูลสาธารณะ (OIT)',
  description: 'การเปิดเผยข้อมูลสาธารณะ (OIT) หัวข้อ O1–O43 ตามการประเมินคุณธรรมและความโปร่งใส (ITA) ของโรงเรียนบ้านสามแยก อำเภอเกาะจันทร์',
  path: '/ita',
});

export default async function ItaPage() {
  const data = await getItaData();

  return (
    <div className="min-h-screen bg-surface pb-24">

      <div className="max-w-7xl mx-auto px-6 py-6">
        <header className="mb-12 text-center lg:text-left">
          <h1 className="text-3xl lg:text-4xl font-bold text-heading mb-4">แบบตรวจการเปิดเผยข้อมูลสาธารณะ (Open Data Integrity and Transparency Assessment: OIT)</h1>
          <div className="w-16 h-1 bg-pink-500 rounded-full mx-auto lg:mx-0"></div>
        </header>

        {/* เรียกใช้งาน Search & Filter Component */}
        <ItaSearchFilter data={data} />
      </div>
    </div>
  );
}