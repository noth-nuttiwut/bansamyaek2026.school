import { ArrowRight } from "lucide-react";
import Link from "next/link";

const highlight = "text-pink-300";

const NewHeroComponent = () => {
  return (
    <section className="relative flex min-h-[560px] items-center justify-center overflow-hidden bg-gradient-to-b from-navy-950 via-navy-900 to-navy-800 py-20">
      <div className="relative z-10 max-w-4xl px-4 text-center">
        <span className="mb-6 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 font-heading font-semibold tracking-wide text-navy-100">
          ยินดีต้อนรับสู่รั้วบ้านสามแยก
        </span>
        <h1 className="mb-10 text-4xl font-bold leading-tight text-white md:text-5xl">
          ขับเคลื่อนด้วย <span className={highlight}>นวัตกรรม</span>
          <br />ทำโรงเรียนให้เหมือน <span className={highlight}>บ้าน</span>
          <br />ประสานสัมพันธ์ <span className={highlight}>ชุมชน</span>
          <br />ยกระดับผลการ <span className={highlight}>เรียนรู้</span>
          <br />สู่ทักษะใน <span className={highlight}>อนาคต</span>
        </h1>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/ita/O7"
            className="flex min-h-11 items-center gap-2 rounded-lg bg-white px-7 py-3 font-heading font-semibold text-navy-900 transition-colors hover:bg-navy-50"
          >
            อ่านข่าวประชาสัมพันธ์ <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link
            href="/about"
            className="flex min-h-11 items-center rounded-lg bg-pink-600 px-7 py-3 font-heading font-semibold text-white transition-colors hover:bg-pink-700"
          >
            เกี่ยวกับเรา
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NewHeroComponent;
