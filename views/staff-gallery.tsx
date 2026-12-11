import Image from 'next/image';
import { getBoardImage } from "@/lib/googleDrive";
import { ImageInfo } from "@/types/ita";
import { getDisplayUrl } from "@/lib/utils";
import { pageMetadata } from '@/lib/seo';
import type { Locale } from '@/lib/i18n';

export const metadata = (lang: Locale) => pageMetadata(lang, {
  title: { th: 'ทำเนียบบุคลากร', en: 'Staff directory' },
  description: 'ทำเนียบคณะครูและบุคลากรโรงเรียนบ้านสามแยก อำเภอเกาะจันทร์ จังหวัดชลบุรี',
  path: '/staff-gallery',
});


export default async function SGPage() {
  
  const image : ImageInfo[] = await getBoardImage();
  
  if (!image) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-2xl font-bold">No image found</p>
      </div>
    );
  }
  
  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-heading mb-4">ทำเนียบบุคลากร</h1>
          <p className="text-brand font-bold tracking-[0.2em] uppercase text-sm">Staff of Bansamyaek School</p>
          <div className="w-24 h-1.5 bg-primary rounded-full mx-auto mt-6"></div>
        </div>
        
        {/* 📸 ส่วนแสดงภาพรวม */}
          <div className="relative group overflow-hidden rounded-2xl shadow-2xl border-[6px] border-surface-raised bg-surface-raised">
            <Image
              src={getDisplayUrl(image[0].url)}
              alt="ภาพหมู่คณะครูและบุคลากรโรงเรียนบ้านสามแยก"
              width={1920}
              height={1080}
              quality={60}
              loading="lazy"
              className="w-full object-contain transition-transform duration-700 group-hover:scale-108 aspect-square"
              />
            {/* Overlay ตกแต่งจางๆ */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-12">
              <p className="text-white text-2xl font-bold">“ร่วมแรง ร่วมใจ เพื่ออนาคตของศิษย์ บ้านสามแยก”</p>
            </div>
          </div>
      </div>
    </section>
  );
};





