import Link from 'next/link';
import type { Metadata } from 'next';
import { buttonStyles } from '@/components/ui/buttonStyles';

export const metadata: Metadata = {
  title: 'ไม่พบหน้าที่ต้องการ',
};

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-surface px-6 py-24">
      <div className="max-w-xl text-center">
        <p className="mb-4 font-heading text-sm font-bold tracking-widest text-accent-text">404</p>
        <h1 className="mb-4 text-3xl font-bold text-heading md:text-4xl">ไม่พบหน้าที่ต้องการ</h1>
        <p className="mb-10 leading-relaxed text-fg-muted">
          หน้าที่คุณค้นหาอาจถูกย้าย เปลี่ยนชื่อ หรือไม่มีอยู่ในเว็บไซต์โรงเรียนบ้านสามแยก
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/" className={buttonStyles('primary')}>
            กลับหน้าแรก
          </Link>
          <Link href="/ita" className={buttonStyles('outline')}>
            ข้อมูล ITA
          </Link>
        </div>
      </div>
    </div>
  );
}
