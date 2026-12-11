import Image from 'next/image';
import { FileText, Target, Eye, Award } from 'lucide-react';
import Logo from '@/public/logo.png';
import { pageMetadata } from '@/lib/seo';
import { buttonStyles } from '@/components/ui/buttonStyles';
import type { Locale } from '@/lib/i18n';

export const metadata = (lang: Locale) => pageMetadata(lang, {
  title: { th: 'เกี่ยวกับเรา', en: 'About the school' },
  description: 'ปรัชญา ประวัติ วิสัยทัศน์และพันธกิจของโรงเรียนบ้านสามแยก อำเภอเกาะจันทร์ จังหวัดชลบุรี',
  path: '/about',
});

const documents = [
  {
    title: 'ประวัติโรงเรียน',
    desc: 'ศึกษาความเป็นมาและรากฐานของโรงเรียนบ้านสามแยก จากอดีตจนถึงปัจจุบัน',
    url: 'https://drive.google.com/file/d/1U5LdJd9xbfVaCs4AOShyqxjCwvGo7mtb/view?usp=drive_link',
    Icon: FileText,
    BgIcon: FileText,
  },
  {
    title: 'วิสัยทัศน์และพันธกิจ',
    desc: 'เป้าหมายและแนวทางการดำเนินงานเพื่อมุ่งสู่ความสำเร็จทางการศึกษาอย่างยั่งยืน',
    url: 'https://drive.google.com/file/d/1J0CxquARL6pkzXKjnsVplJ72b7dMuXeC/view?usp=drive_link',
    Icon: Eye,
    BgIcon: Target,
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-[80vh] bg-surface">
      <section className="bg-gradient-to-b from-navy-950 to-navy-800 pt-20 pb-24 text-center">
        <h1 className="mb-4 text-4xl font-bold text-white md:text-5xl">เกี่ยวกับเรา</h1>
        <p className="text-lg text-navy-100">รู้จักโรงเรียนบ้านสามแยกให้ดียิ่งขึ้น</p>
      </section>

      <div className="mx-auto -mt-12 max-w-6xl px-5 pb-24 md:px-8">
        <div className="mb-10 flex flex-col items-center gap-10 rounded-2xl border border-border bg-surface-raised p-8 shadow-raised md:flex-row md:p-12">
          <div className="relative h-44 w-44 flex-shrink-0 rounded-full bg-white p-6">
            <Image src={Logo} alt="ตราสัญลักษณ์โรงเรียนบ้านสามแยก" className="object-contain" fill sizes="176px" loading="lazy" />
          </div>
          <div className="text-center md:text-left">
            <p className="mb-4 inline-flex items-center gap-2 font-heading text-sm font-semibold uppercase tracking-wider text-accent-text">
              <Award size={20} aria-hidden="true" /> Philosophy
            </p>
            <h2 className="mb-6 text-3xl font-bold text-heading">ปรัชญาโรงเรียน</h2>
            <p className="text-2xl leading-relaxed text-fg-muted">“ปญฺญา นรนํ รตนํ : ปัญญาเป็นแก้วของนรชน”</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {documents.map(({ title, desc, url, Icon, BgIcon }) => (
            <div key={title} className="relative overflow-hidden rounded-2xl border border-border bg-surface-raised p-8 shadow-card">
              <BgIcon size={120} aria-hidden="true" className="absolute top-4 right-4 text-brand opacity-5" />
              <h3 className="mb-4 flex items-center gap-3 text-2xl font-bold text-heading">
                <Icon className="text-brand" aria-hidden="true" /> {title}
              </h3>
              <p className="mb-8 text-fg-muted">{desc}</p>
              <a href={url} target="_blank" rel="noopener noreferrer" className={buttonStyles('primary')}>
                เปิดดูไฟล์ PDF<span className="sr-only"> {title} (เปิดในแท็บใหม่)</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
