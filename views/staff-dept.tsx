import { ShieldCheck, ArrowLeft, Users } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound, redirect } from 'next/navigation';
import { getAllStaffImages } from '@/lib/googleDrive';
import { getDisplayUrl, cleanFileName } from '@/lib/utils';
import { ITAGroup } from '@/types/ita';
import { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { STAFF_DEPARTMENTS } from '@/lib/constants';
import { localizePath, type Locale } from '@/lib/i18n';

const dept_en_th = STAFF_DEPARTMENTS;

export async function metadata(lang: Locale, params: Promise<{ dept: string }>): Promise<Metadata> {
  const { dept } = await params;
  const deptName = dept_en_th[dept as keyof typeof dept_en_th] || "บุคลากร";

  return pageMetadata(lang, {
    title: `ทำเนียบบุคลากร ${deptName}`,
    description: `ข้อมูลบุคลากรและคณะครูในส่วนงาน ${deptName} โรงเรียนบ้านสามแยก`,
    path: `/staff/${dept}`,
  });
}


export async function staticParams() {
  const allData = await getAllStaffImages();
  // สร้าง params เฉพาะกลุ่มงานที่มีโฟลเดอร์อยู่จริงใน Drive
  // (folders that match no department, e.g. ผู้บริหาร, previously produced a junk /staff/general route)
  return allData
    .map((item: ITAGroup) =>
      Object.keys(dept_en_th).find((key) => item.folder_name.includes(dept_en_th[key as keyof typeof dept_en_th]))
    )
    .filter((dept): dept is string => Boolean(dept))
    .map((dept) => ({ dept }));
}

export default async function StaffDeptPage({ lang, params }: { lang: Locale; params: Promise<{ dept: string }> }) {
  const { dept } = await params;
  
  const targetDeptName = dept_en_th[dept as keyof typeof dept_en_th];
  if (!targetDeptName) notFound();

  const allData = await getAllStaffImages();
  
  // ค้นหาข้อมูลกลุ่มงานที่ตรงกับ slug
  const currentDeptData = allData.find(item => item.folder_name.includes(targetDeptName));

  if (!currentDeptData) redirect(localizePath(lang, '/'));

  // แยกข้อมูล หัวหน้า และ ผู้ช่วย
  const head = currentDeptData.files.find(f => f.file_name.includes("หัวหน้า") || f.folder_name.includes("หัวหน้า"));
  const assistants = currentDeptData.files.filter(f => f !== head);

  return (
    <div className="min-h-screen bg-surface pb-24">
      {/* 🏷️ Header Section */}
      <div className="bg-surface-raised border-b border-border py-6 shadow-sm">
        <div className="max-w-7xl mx-auto px-6">
          <Link href={localizePath(lang, '/')} className="flex items-center gap-2 text-brand font-bold text-sm mb-6 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            กลับหน้าแรก
          </Link>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-brand font-bold tracking-[0.3em] uppercase text-xs mb-3">
                {dept.replace(/-/g, " ")}
              </p>
              <h1 className="text-4xl lg:text-6xl font-bold text-heading leading-tight">
                {targetDeptName}
              </h1>
            </div>
            <div className="bg-brand-soft px-8 py-4 rounded-3xl border border-border flex items-center gap-3">
              <Users className="text-brand" />
              <div>
                <span className="text-brand font-bold text-3xl leading-none">
                  {currentDeptData.files.length}
                </span>
                <span className="ml-2 text-accent-text font-bold text-sm uppercase">ท่าน</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-20 space-y-24">
        
        {/* 👑 Section: หัวหน้างาน (Department Head) */}
        {head && (
          <section>
            <div className="flex items-center gap-4 mb-10">
              <span className="w-12 h-[2px] bg-primary"></span>
              <h2 className="text-xl font-bold text-fg-muted uppercase tracking-widest">หัวหน้ากลุ่มงาน</h2>
            </div>
            
            <div className="bg-surface-raised rounded-2xl p-8 lg:p-16 shadow-2xl border border-border flex flex-col lg:flex-row gap-12 items-center transform hover:scale-[1.01] transition-transform duration-500">
              <div className="relative shrink-0">
                {/* ปรับจาก w-80 h-80 เป็นการล็อกความกว้างและใช้ aspect ratio */}
                <div className="w-64 md:w-80 aspect-[3/4] rounded-2xl overflow-hidden border-[12px] border-border shadow-inner relative bg-surface-sunken">
                   <Image 
                     src={getDisplayUrl(head.url)}
                     alt={cleanFileName(head.file_name)}
                     fill
                     className="object-cover object-top" // object-top ช่วยให้เน้นใบหน้า (ส่วนบนของภาพ)
                     referrerPolicy="no-referrer"
                     sizes="(max-width: 768px) 256px, 320px"
                     loading="lazy"
                   />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-primary text-primary-fg p-5 rounded-3xl shadow-xl">
                  <ShieldCheck size={32} />
                </div>
              </div>
              
              <div className="space-y-6 text-center lg:text-left">
                <div>
                  <h3 className="text-4xl font-bold text-heading mb-2">
                    {cleanFileName(head.file_name)}
                  </h3>
                  <p className="text-xl text-brand font-bold">หัวหน้า{targetDeptName}</p>
                </div>
                <p className="text-fg-muted leading-relaxed text-lg max-w-2xl">
                  “ปฏิบัติหน้าที่ด้วยความมุ่งมั่น เพื่อพัฒนาคุณภาพการศึกษาของโรงเรียนบ้านสามแยกอย่างยั่งยืน”
                </p>
              </div>
            </div>
          </section>
        )}

        {/* 👥 Section: ทีมงาน (Assistants) */}
        <section>
          <div className="flex items-center gap-4 mb-10">
            <span className="w-12 h-[2px] bg-primary"></span>
            <h2 className="text-xl font-bold text-fg-muted uppercase tracking-widest">บุคลากรในกลุ่มงาน</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {assistants.map((item, idx) => (
              <div key={idx} className="group bg-surface-raised p-4 rounded-2xl border border-border shadow-sm hover:shadow-2xl transition-all duration-500">
                {/* ใช้ aspect-[3/4] เพื่อให้พอดีกับรูป 1536x2048 */}
                <div className="relative aspect-[3/4] rounded-2xl bg-surface-sunken mb-6 overflow-hidden border-4 border-surface-raised shadow-md transition-all">
                   <Image 
                     src={getDisplayUrl(item.url)}
                     alt={cleanFileName(item.file_name)}
                     fill
                     className="object-cover object-top group-hover:scale-110 transition-transform duration-700"
                     referrerPolicy="no-referrer"
                     sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                     loading="lazy"
                   />
                </div>
                <div className="text-center pb-2">
                  <h4 className="text-lg font-bold text-heading">
                    {cleanFileName(item.file_name)}
                  </h4>
                  <p className="text-xs text-brand font-bold uppercase tracking-wider mt-1">
                    {item.folder_name || 'ผู้ช่วยงาน'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}