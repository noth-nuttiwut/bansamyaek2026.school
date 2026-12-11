import { Facebook, Camera, Newspaper, BookOpen, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/siteConfig';

const services = [
  { title: "FB: bansamyaek", desc: "ติดตามข่าวสารผ่าน Facebook", Icon: Facebook, link: SITE_CONFIG.social.facebook },
  { title: "ภาพกิจกรรม", desc: "ประมวลภาพกิจกรรมโรงเรียน", Icon: Camera, link: "/gallery" },
  { title: "ข่าวสารบ้านสามแยก", desc: "วารสารและข่าวประชาสัมพันธ์", Icon: Newspaper, link: "/ita/O7" },
  { title: "E-service", desc: "ห้องเรียนออนไลน์", Icon: BookOpen, link: "/e-learning" },
];

const OnlineServices = () => {
  return (
    <section className="bg-surface-sunken py-20">
      <div className="mx-auto max-w-7xl px-5 text-center md:px-8">
        <h2 className="mb-4 text-3xl font-bold text-heading">บริการออนไลน์</h2>
        <p className="mx-auto mb-14 max-w-2xl text-fg-muted">
          เข้าถึงระบบงานและข้อมูลต่างๆ ของโรงเรียนบ้านสามแยกได้อย่างรวดเร็วผ่านระบบอิเล็กทรอนิกส์
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(({ title, desc, Icon, link }) => {
            const isExternal = link.startsWith("http");
            return (
              <Link
                key={link}
                href={link}
                {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group relative flex flex-col items-center rounded-2xl border border-border bg-surface-raised p-8 shadow-card transition-shadow hover:shadow-raised"
              >
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                  <Icon className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="mb-2 text-xl font-bold text-heading">{title}</h3>
                <p className="text-sm leading-relaxed text-fg-muted">
                  {desc}
                  {isExternal && <span className="sr-only"> (เปิดในแท็บใหม่)</span>}
                </p>
                <ArrowRight
                  className="mt-5 h-5 w-5 text-border-strong transition-colors group-hover:text-accent-text"
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OnlineServices;
