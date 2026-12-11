import { Book, Video, ChevronRight } from 'lucide-react';
import { getELearningData } from '@/lib/googleDrive';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';
import { localizePath } from '@/lib/i18n';
import type { Locale } from '@/lib/i18n';

export const metadata = (lang: Locale) => pageMetadata(lang, {
  title: { th: 'คลังบทเรียนออนไลน์', en: 'Online lessons' },
  description: 'บทเรียนและสื่อการสอนออนไลน์จากคุณครูโรงเรียนบ้านสามแยก เรียนรู้ได้ทุกที่ ทุกเวลา',
  path: '/e-learning',
});

export default async function ELearningDashboard({ lang }: { lang: Locale }) {
  const data = await getELearningData();
  
  if (!data) {
    return (
      <div className="min-h-screen bg-surface pb-24">
        <header className="bg-surface-raised border-b border-border py-20 shadow-sm text-center">
          <div className="max-w-4xl mx-auto px-6">
            <span className="text-brand font-bold tracking-widest uppercase text-sm">Online Learning</span>
            <h1 className="text-4xl md:text-6xl font-bold text-heading mt-4">คลังบทเรียนออนไลน์</h1>
            <p className="text-fg-muted mt-6 text-lg font-light">เรียนรู้ได้ทุกที่ ทุกเวลา กับคุณครูโรงเรียนบ้านสามแยก</p>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-6 -mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="group bg-surface-raised p-8 rounded-2xl shadow-xl border border-border hover:-translate-y-2 transition-all duration-500 cursor-pointer">
            <div className="w-16 h-16 bg-brand-soft rounded-2xl flex items-center justify-center text-brand mb-6 group-hover:bg-primary group-hover:text-primary-fg transition-colors duration-500">
              <Video className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold text-heading mb-2">ไม่พบข้อมูล</h2>
            <p className="text-fg-muted">ไม่พบข้อมูล</p>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-surface pb-24">
      <header className="bg-surface-raised border-b border-border py-20 shadow-sm text-center">
        <div className="max-w-4xl mx-auto px-6">
          <span className="text-brand font-bold tracking-widest uppercase text-sm">Online Learning</span>
          <h1 className="text-4xl md:text-6xl font-bold text-heading mt-4">คลังบทเรียนออนไลน์</h1>
          <p className="text-fg-muted mt-6 text-lg font-light">เรียนรู้ได้ทุกที่ ทุกเวลา กับคุณครูโรงเรียนบ้านสามแยก</p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 -mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Link key="นวัตกรรมและเทคโนโลยี-1" href={localizePath(lang, '/e-learning/flowchart')}>
          <div className="group bg-surface-raised p-8 rounded-2xl shadow-xl border border-border hover:-translate-y-2 transition-all duration-500 cursor-pointer">
            <div className="w-16 h-16 bg-brand-soft rounded-2xl flex items-center justify-center text-brand mb-6 group-hover:bg-primary group-hover:text-primary-fg transition-colors duration-500">
              <Book size={32} />
            </div>
            <h3 className="text-2xl font-bold text-fg"> นวัตกรรมและเทคโนโลยี </h3>
            <p className="text-fg-muted mt-2 font-bold uppercase tracking-tighter">
              1 บทเรียนที่พร้อมเรียนรู้
            </p>
            <div className="mt-8 flex items-center justify-between text-brand font-bold">
              <span>เข้าสู่บทเรียน</span>
              <div className="w-10 h-10 rounded-full border-2 border-border flex items-center justify-center group-hover:bg-primary group-hover:text-primary-fg group-hover:border-brand transition-all">
                <ChevronRight size={20} />
              </div>
            </div>
          </div>
        </Link>
        
        
        {data.map((item) => (
          <Link key={item.subject} href={localizePath(lang, `/e-learning/${encodeURIComponent(item.subject)}`)}>
            <div className="group bg-surface-raised p-8 rounded-2xl shadow-xl border border-border hover:-translate-y-2 transition-all duration-500 cursor-pointer">
              <div className="w-16 h-16 bg-brand-soft rounded-2xl flex items-center justify-center text-brand mb-6 group-hover:bg-primary group-hover:text-primary-fg transition-colors duration-500">
                <Book size={32} />
              </div>
              <h3 className="text-2xl font-bold text-fg">{item.subject}</h3>
              <p className="text-fg-muted mt-2 font-bold uppercase tracking-tighter">
                {item.videos.length} บทเรียนที่พร้อมเรียนรู้
              </p>
              <div className="mt-8 flex items-center justify-between text-brand font-bold">
                <span>เข้าสู่บทเรียน</span>
                <div className="w-10 h-10 rounded-full border-2 border-border flex items-center justify-center group-hover:bg-primary group-hover:text-primary-fg group-hover:border-brand transition-all">
                  <ChevronRight size={20} />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}