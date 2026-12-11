import Link from 'next/link';
import { Facebook, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { SITE_CONFIG } from '@/libs/siteConfig';

const linkStyle = 'underline-offset-4 transition-colors hover:text-white hover:underline';
const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface-inverse px-5 pt-16 pb-8 text-on-inverse-muted md:px-8">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="mb-4 font-heading text-2xl font-bold text-white">โรงเรียนบ้านสามแยก</p>
          <p className="mb-6 max-w-sm leading-relaxed">
            จัดการศึกษาอย่างมีคุณภาพ พัฒนาผู้เรียนตามมาตรฐานสากล บนพื้นฐานความเป็นไทย
          </p>
          <div className="flex gap-3">
            <Link
              href={SITE_CONFIG.social.facebook}
              {...external}
              aria-label="Facebook โรงเรียนบ้านสามแยก (เปิดในแท็บใหม่)"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-pink-600"
            >
              <Facebook className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              href={SITE_CONFIG.social.youtube}
              {...external}
              aria-label="YouTube โรงเรียนบ้านสามแยก (เปิดในแท็บใหม่)"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-pink-600"
            >
              <Youtube className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div>
          <h2 className="mb-5 font-semibold text-white">ติดต่อสอบถาม</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-pink-300" aria-hidden="true" />038-209-086</li>
            <li className="flex items-start gap-2 break-all"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-pink-300" aria-hidden="true" />{SITE_CONFIG.contact.email}</li>
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-pink-300" aria-hidden="true" />อ.เกาะจันทร์ จ.ชลบุรี</li>
          </ul>
        </div>

        <div>
          <h2 className="mb-5 font-semibold text-white">E-Service</h2>
          <ul className="space-y-3 text-sm">
            <li><Link {...external} href={SITE_CONFIG.social.chon2} className={linkStyle}>สำนักงานเขตพื้นที่การศึกษาประถมศึกษา ชลบุรี เขต 2</Link></li>
            <li><Link {...external} href={SITE_CONFIG.social.amss} className={linkStyle}>AMSS++</Link></li>
            <li><Link {...external} href={SITE_CONFIG.social.emoney} className={linkStyle}>E-Money</Link></li>
            <li><Link href="/e-learning" className={linkStyle}>E-Learning</Link></li>
            <li><Link href="/ita" className={linkStyle}>ITA / ข้อมูลสาธารณะ</Link></li>
            <li><Link href="/ita/O10" className={linkStyle}>นโยบายคุ้มครองข้อมูลส่วนบุคคล</Link></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl">
        <div className="h-[3px] rounded-full bg-gradient-to-r from-navy-500 to-pink-500" aria-hidden="true" />
        <p className="pt-6 text-center text-sm">© {year} โรงเรียนบ้านสามแยก · Bansamyaek School</p>
      </div>
    </footer>
  );
}
