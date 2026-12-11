import Image from 'next/image';
import { getAllStaffImages } from '@/libs/getGoogleDriveData';
import { getDisplayUrl, cleanFileName } from '@/libs/utils';

export default async function Director() {
  const allData = await getAllStaffImages();
  const directorData = allData.find(item => item.folder_name.includes("ผู้บริหาร"));

  if (!directorData) {
    return null;
  }

  return (
    <section className="bg-surface py-20 md:py-24">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <div className="flex flex-col items-center gap-12 rounded-3xl border border-border bg-surface-raised p-8 shadow-card lg:flex-row lg:p-14">
          <div className="relative aspect-[3/4] w-64 overflow-hidden rounded-2xl border-8 border-surface-sunken bg-surface-sunken md:w-80">
            <Image
              src={getDisplayUrl(directorData.files[0].url)}
              alt={`${cleanFileName(directorData.files[0].file_name)} ผู้อำนวยการโรงเรียนบ้านสามแยก`}
              width={400}
              height={600}
              quality={75}
              className="aspect-[3/4] rounded-xl object-cover object-top" // object-top keeps the face in frame
              referrerPolicy="no-referrer"
              sizes="(max-width: 768px) 256px, 320px"
              loading="lazy"
            />
          </div>
          <div className="text-center lg:text-left">
            <h2 className="mb-3 text-3xl font-bold text-heading md:text-4xl">{cleanFileName(directorData.files[0].file_name)}</h2>
            <p className="mb-8 font-heading text-xl font-semibold text-accent-text md:text-2xl">ผู้อำนวยการโรงเรียนบ้านสามแยก</p>
            <div className="relative">
              <span aria-hidden="true" className="absolute -top-10 -left-6 font-serif text-7xl text-pink-200 dark:text-pink-900">“</span>
              <p className="relative z-10 text-xl font-medium leading-relaxed text-fg-muted">
                ปรัชญาของโรงเรียน คือ ปญฺญา นรนํ รตนํ ปัญญาเป็นแก้วของนรชน
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
