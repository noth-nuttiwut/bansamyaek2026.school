import Link from 'next/link';
import { BookOpen, Building2, Users, Wallet } from 'lucide-react';

const departments = [
  { title: "งานวิชาการ", desc: "พัฒนาการเรียนการสอนและหลักสูตร", Icon: BookOpen, url: "/staff/academic-affairs-administration" },
  { title: "งานงบประมาณ", desc: "บริหารจัดการงบประมาณอย่างโปร่งใส", Icon: Wallet, url: "/staff/budget-finance-administration" },
  { title: "งานบุคลากร", desc: "ส่งเสริมวิชาชีพบุคลากรสู่ความเป็นเลิศ", Icon: Users, url: "/staff/personnel-administration" },
  { title: "งานบริหารทั่วไป", desc: "ดูแลอาคารสถานที่ให้ปลอดภัย", Icon: Building2, url: "/staff/general-administration" },
];

export default function Departments() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
      <div className="mb-14 text-center">
        <h2 className="mb-4 text-3xl font-bold text-heading">โครงสร้างการบริหารงาน</h2>
        <div className="mx-auto h-1 w-16 rounded-full bg-pink-500" aria-hidden="true" />
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
        {departments.map(({ title, desc, Icon, url }) => (
          <Link
            href={url}
            key={url}
            className="group rounded-2xl border border-border bg-surface-raised p-8 text-center shadow-card transition-shadow hover:shadow-raised"
          >
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-soft text-brand transition-colors group-hover:bg-primary group-hover:text-primary-fg">
              <Icon className="h-8 w-8" aria-hidden="true" />
            </div>
            <h3 className="mb-3 text-xl font-bold text-heading">{title}</h3>
            <p className="text-sm leading-relaxed text-fg-muted">{desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
};
