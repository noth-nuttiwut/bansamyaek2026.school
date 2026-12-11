import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ไม่พบหน้าที่ต้องการ',
};

export default function NotFound() {
  return (
    <div className="min-h-[60vh] bg-[#FDFBF7] flex items-center justify-center px-6 py-24">
      <div className="max-w-xl text-center">
        <p className="text-orange-700 font-bold tracking-widest text-sm mb-4">404</p>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">ไม่พบหน้าที่ต้องการ</h1>
        <p className="text-gray-600 leading-relaxed mb-10">
          หน้าที่คุณค้นหาอาจถูกย้าย เปลี่ยนชื่อ หรือไม่มีอยู่ในเว็บไซต์โรงเรียนบ้านสามแยก
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="px-8 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-xl font-semibold transition-colors"
          >
            กลับหน้าแรก
          </Link>
          <Link
            href="/ita"
            className="px-8 py-3 bg-white border border-stone-300 hover:border-orange-500 text-gray-800 rounded-xl font-semibold transition-colors"
          >
            ข้อมูล ITA
          </Link>
        </div>
      </div>
    </div>
  );
}
