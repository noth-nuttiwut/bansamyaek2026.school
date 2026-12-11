import { ShieldCheck } from 'lucide-react';
import { itaMetadata } from '@/lib/seo';
import ItaPageHeader from '@/components/ita/ItaPageHeader';
import type { Locale } from '@/lib/i18n';

export const metadata = (lang: Locale) => itaMetadata(lang, 'O28');

export default function O28Page({ lang }: { lang: Locale }) {
  return (
    <div className="min-h-[70vh] bg-surface pb-16">
      <div className="mx-auto mt-12 max-w-5xl px-5 md:px-8">
        <ItaPageHeader lang={lang} code="O28" title="ช่องทางแจ้งเรื่องร้องเรียนการทุจริตและประพฤติมิชอบ" />
      </div>
      <section className="mx-auto max-w-4xl space-y-6 px-5 md:px-8">
        <div className="rounded-2xl border border-border bg-brand-soft p-8 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-fg">
            <ShieldCheck className="h-8 w-8" aria-hidden="true" />
          </div>
          <h2 className="mb-2 text-3xl font-bold text-heading">ช่องทางแจ้งเรื่องร้องเรียน</h2>
          <p className="font-medium text-brand-soft-fg">การทุจริตและประพฤติมิชอบของเจ้าหน้าที่</p>
          <p className="mt-6 inline-block rounded-full bg-surface-raised px-5 py-2 font-heading text-sm font-semibold text-accent-text shadow-card">
            ข้อมูลของท่านจะถูกเก็บเป็นความลับสูงสุด
          </p>
        </div>

        <div className="flex flex-col items-center gap-6 rounded-2xl border border-border bg-surface-raised p-8 shadow-card">
          <div className="text-center">
            <h3 className="mb-2 text-2xl font-bold text-heading">แจ้งผ่านระบบออนไลน์</h3>
            <p className="text-fg-muted">กรอกข้อมูลผ่านแบบฟอร์มอิเล็กทรอนิกส์ (E-Form) รวดเร็วและปลอดภัย</p>
          </div>
          <iframe
            title="แบบฟอร์มแจ้งเรื่องร้องเรียนการทุจริตและประพฤติมิชอบ (Google Forms)"
            src="https://docs.google.com/forms/d/e/1FAIpQLSd6PrtNT2ZN4GmG92yjgtUmKpNqIhWnS66JNRpelyCID_7AKA/viewform?embedded=true"
            width="100%"
            className="h-[65vh] w-full rounded-xl bg-white"
          ></iframe>
        </div>

        <div className="grid grid-cols-1 gap-6 text-center md:grid-cols-2">
          <div className="rounded-2xl bg-surface-inverse p-7 text-white">
            <p className="mb-2 font-heading text-sm font-semibold text-on-inverse-muted">สายตรงผู้อำนวยการ</p>
            <p className="font-heading text-2xl font-bold">038-209-086</p>
          </div>
          <div className="rounded-2xl border border-border bg-surface-raised p-7">
            <p className="mb-2 font-heading text-sm font-semibold text-accent-text">ส่งจดหมายด้วยตนเอง</p>
            <p className="font-semibold text-fg">ตู้แดงรับเรื่องร้องเรียนหน้าอาคารบริหาร</p>
          </div>
        </div>
      </section>
    </div>
  );
}
