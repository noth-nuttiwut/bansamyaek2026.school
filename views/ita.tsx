import { getItaData } from '@/lib/googleDrive';
import ItaSearchFilter from '@/components/ita/ItaSearchFilter';
import { HAND_BUILT_ITA_ITEMS, ITA_SECTIONS } from '@/lib/constants';
import { pageMetadata } from '@/lib/seo';
import type { Locale } from '@/lib/i18n';

export const metadata = (lang: Locale) => pageMetadata(lang, {
  title: { th: 'ITA แบบตรวจการเปิดเผยข้อมูลสาธารณะ (OIT)', en: 'ITA public information (OIT)' },
  description: 'การเปิดเผยข้อมูลสาธารณะ (OIT) หัวข้อ O1–O43 ตามการประเมินคุณธรรมและความโปร่งใส (ITA) ของโรงเรียนบ้านสามแยก อำเภอเกาะจันทร์',
  path: '/ita',
});

export default async function ItaPage() {
  const data = await getItaData();
  const itemCount = data.length;
  const fileCount = data
    .filter((group) => !HAND_BUILT_ITA_ITEMS.includes(group.folder_name))
    .reduce((n, group) => n + group.files.length, 0);

  return (
    <div className="min-h-screen bg-surface pb-24">
      <div className="mx-auto max-w-7xl px-5 pt-10 md:px-8">
        <header className="mb-6">
          <p className="font-heading text-sm font-semibold text-accent-text">
            ITA · การประเมินคุณธรรมและความโปร่งใสในการดำเนินงานของหน่วยงานภาครัฐ
          </p>
          <h1 className="mt-1 text-3xl font-bold leading-tight text-heading lg:text-4xl">
            แบบตรวจการเปิดเผยข้อมูลสาธารณะ (OIT)
          </h1>
          <p className="mt-2 text-fg-muted">Open Data Integrity and Transparency Assessment · หัวข้อ O1–O43</p>
          {itemCount > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2.5 text-sm">
              {[
                [Object.keys(ITA_SECTIONS).length, 'หมวด'],
                [itemCount, 'หัวข้อ'],
                [fileCount, 'ไฟล์เอกสาร'],
              ].map(([value, label]) => (
                <li key={label} className="flex items-baseline gap-1.5 rounded-lg border border-border bg-surface-raised px-3 py-1.5">
                  <span className="font-heading text-lg font-bold text-heading">{value}</span>
                  <span className="text-fg-muted">{label}</span>
                </li>
              ))}
            </ul>
          )}
        </header>

        {itemCount > 0 ? (
          <ItaSearchFilter data={data} />
        ) : (
          <p className="rounded-xl border border-border bg-surface-raised p-8 text-center text-fg-muted">
            ไม่สามารถโหลดรายการเอกสาร ITA ได้ในขณะนี้ กรุณาลองใหม่อีกครั้งภายหลัง
          </p>
        )}
      </div>
    </div>
  );
}
