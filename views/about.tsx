import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Baby,
  CalendarDays,
  Coins,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
  LandPlot,
  Lightbulb,
  MapPin,
  Network,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  type LucideIcon,
} from 'lucide-react';
import SiteMap from '@/components/about/SiteMap';
import { getDictionary } from '@/dictionaries';
import { ABOUT_PDFS, AFFILIATION, FACTS, HISTORY, MISSIONS } from '@/lib/about';
import { getDirector } from '@/lib/director';
import { driveImageUrl } from '@/lib/driveFiles';
import { localizePath, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/siteConfig';
import Logo from '@/public/logo.png';
// Drive gallery photo chosen in the Phase 4 proposal (PDPA consent confirmed by the owner).
import heroPhoto from '@/public/about/students-corridor.jpg';

export const metadata = (lang: Locale) => pageMetadata(lang, {
  title: { th: 'เกี่ยวกับเรา', en: 'About the school' },
  description:
    'ประวัติ ปรัชญา วิสัยทัศน์ พันธกิจ และผังบริเวณโรงเรียนบ้านสามแยก อำเภอเกาะจันทร์ จังหวัดชลบุรี สังกัด สพป.ชลบุรี เขต 2',
  path: '/about',
});

// The page content is official Thai text (lib/about.ts); it is shown in Thai on both language trees.
const th = getDictionary('th').home;
const thCommon = getDictionary('th').common;

const FACT_CARDS: { fact: { value: string; label: string }; Icon: LucideIcon }[] = [
  { fact: FACTS.founded, Icon: CalendarDays },
  { fact: FACTS.levels, Icon: GraduationCap },
  { fact: FACTS.area, Icon: LandPlot },
];

const MISSION_ICONS: LucideIcon[] = [Lightbulb, ShieldCheck, HeartHandshake, Coins, Users, Baby, TrendingUp, Sparkles, Network];

const SECTIONS = [
  { id: 'philosophy', label: 'ปรัชญาและอัตลักษณ์' },
  { id: 'vision', label: 'วิสัยทัศน์' },
  { id: 'mission', label: 'พันธกิจ' },
  { id: 'history', label: 'ประวัติ' },
  { id: 'site-map', label: 'ผังโรงเรียน' },
  { id: 'more', label: 'ผู้บริหารและเอกสาร' },
] as const;

const wrap = 'mx-auto max-w-7xl px-5 md:px-8';
const card = 'rounded-2xl border border-border bg-surface-raised shadow-card';
const section = 'scroll-mt-36 py-16 md:py-22';

function Kicker({ children, className = 'text-accent-text' }: { children: ReactNode; className?: string }) {
  return (
    <p className={`mb-1.5 flex items-center gap-2 font-heading text-sm font-semibold ${className}`}>
      <span className="h-0.5 w-6 rounded-full bg-current" aria-hidden="true" />
      {children}
    </p>
  );
}

function SectionHead({ id, kicker, title, text }: { id: string; kicker: string; title: string; text?: string }) {
  return (
    <div className="mb-8">
      <Kicker>{kicker}</Kicker>
      <h2 id={id} className="text-[clamp(1.6rem,3.2vw,2.2rem)] font-bold leading-tight text-heading">
        {title}
      </h2>
      {text && <p className="mt-2 max-w-[60ch] text-fg-muted">{text}</p>}
    </div>
  );
}

export default async function AboutPage({ lang }: { lang: Locale }) {
  const director = await getDirector();
  const newTab = getDictionary(lang).common.newTab;

  return (
    <div className="bg-surface">
      {/* Hero */}
      <section aria-labelledby="about-title" className="relative isolate overflow-hidden bg-band-deep text-white">
        <Image
          src={heroPhoto}
          alt=""
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          quality={75}
          className="-z-20 object-cover object-[50%_30%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(var(--rgb-overlay)/0.55),rgb(var(--rgb-overlay)/0.93)_70%)] lg:bg-[linear-gradient(90deg,rgb(var(--rgb-overlay)/0.95)_0%,rgb(var(--rgb-overlay)/0.82)_45%,rgb(var(--rgb-overlay)/0.25)_100%)]"
        />
        <div className={`${wrap} pt-14 pb-28 lg:pt-22 lg:pb-36`}>
          <nav aria-label="เส้นทาง" className="mb-6 text-sm text-on-inverse-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href={localizePath(lang, '/')} className="underline underline-offset-4 hover:text-white">
                  หน้าแรก
                </Link>
              </li>
              <li aria-hidden="true">›</li>
              <li aria-current="page">เกี่ยวกับโรงเรียน</li>
            </ol>
          </nav>
          <Kicker className="text-band-accent">เกี่ยวกับโรงเรียน</Kicker>
          <h1 id="about-title" className="max-w-[16ch] text-[clamp(2.1rem,5vw,3.4rem)] font-bold leading-[1.2] text-white">
            {SITE_CONFIG.schoolName}
          </h1>
          <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-on-inverse">
            {HISTORY.intro} {AFFILIATION}
          </p>
        </div>
      </section>

      {/* Key facts */}
      <div className={`${wrap} relative z-10 -mt-18`}>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4">
          {FACT_CARDS.map(({ fact, Icon }) => (
            <li key={fact.value} className={`${card} flex flex-col gap-1 p-4 last:col-span-2 sm:p-5 sm:last:col-span-1`}>
              <span className="mb-1.5 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-heading text-[clamp(1.15rem,2.4vw,1.5rem)] font-bold leading-tight text-heading">
                {fact.value}
              </span>
              <span className="text-sm leading-snug text-fg-muted">{fact.label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* In-page navigation */}
      <nav
        aria-label="หัวข้อในหน้านี้"
        className="sticky top-20 z-30 mt-10 border-b border-border bg-surface/92 backdrop-blur-md"
      >
        <ul className={`${wrap} flex gap-1 overflow-x-auto py-2 [scrollbar-width:none]`}>
          {SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-3.5 py-1.5 font-heading text-sm font-semibold text-fg-muted transition-colors hover:bg-brand-soft hover:text-brand"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Philosophy and identity */}
      <section id="philosophy" aria-labelledby="philosophy-title" className={section}>
        <div className={wrap}>
          <SectionHead id="philosophy-title" kicker="อัตลักษณ์" title="ปรัชญาโรงเรียน" />
          <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
            <figure className={`${card} relative grid items-center gap-6 overflow-hidden p-7 sm:grid-cols-[auto_1fr] sm:p-10`}>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,var(--accent-soft),transparent_70%)]"
              />
              <span className="relative flex h-32 w-32 items-center justify-center rounded-full border border-border bg-white shadow-card">
                <Image src={Logo} alt={thCommon.logoAlt} width={104} height={104} className="object-contain" />
              </span>
              <blockquote className="relative">
                <p className="font-heading text-sm font-semibold text-fg-muted">ปรัชญาโรงเรียน</p>
                <p className="mt-1 font-heading text-[clamp(1.8rem,4vw,2.5rem)] font-bold leading-tight text-heading">
                  “{th.philosophy.pali}”
                </p>
                <p className="mt-1.5 text-lg text-fg">{th.philosophy.meaning}</p>
              </blockquote>
            </figure>
            <div className="grid gap-5">
              <div className={`${card} p-6`}>
                <h3 className="mb-3.5 font-heading text-base font-bold text-heading">สีประจำโรงเรียน</h3>
                <div className="flex gap-3">
                  <span className="flex min-h-20 flex-1 items-end rounded-xl bg-[linear-gradient(135deg,var(--color-navy-800),var(--color-navy-950))] p-3.5 font-heading font-bold text-white">
                    น้ำเงิน
                  </span>
                  <span className="flex min-h-20 flex-1 items-end rounded-xl bg-[linear-gradient(135deg,var(--color-pink-500),var(--color-pink-700))] p-3.5 font-heading font-bold text-white">
                    ชมพู
                  </span>
                </div>
              </div>
              <div className={`${card} flex items-start gap-3.5 p-6`}>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-text">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-heading text-base font-bold text-heading">ที่ตั้งและสังกัด</h3>
                  <p className="mt-1 text-[0.95rem] text-fg-muted">
                    {SITE_CONFIG.contact.address} · {AFFILIATION}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section
        id="vision"
        aria-labelledby="vision-title"
        className={`${section} relative overflow-hidden bg-surface-inverse text-on-inverse`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-56 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgb(var(--rgb-glow-b)/0.28),transparent_65%)]"
        />
        <div className={`${wrap} relative`}>
          <h2 id="vision-title" className="flex items-center gap-2 font-heading text-[0.95rem] font-semibold text-band-accent">
            <span className="h-0.5 w-6 rounded-full bg-current" aria-hidden="true" />
            วิสัยทัศน์
          </h2>
          <span aria-hidden="true" className="mt-5 block h-10 font-serif text-7xl leading-none text-band-highlight">
            “
          </span>
          <blockquote>
            <p className="max-w-[30ch] font-heading text-[clamp(1.55rem,3.6vw,2.6rem)] font-bold leading-[1.45] text-white">
              {th.hero.motto.map(([before, word, after], i) => (
                <span key={word}>
                  {i > 0 && ' '}
                  {before}
                  <span className="text-band-highlight">{word}</span>
                  {after}
                </span>
              ))}
            </p>
          </blockquote>
        </div>
      </section>

      {/* Mission */}
      <section id="mission" aria-labelledby="mission-title" className={section}>
        <div className={wrap}>
          <SectionHead id="mission-title" kicker="สิ่งที่โรงเรียนมุ่งดำเนินการ" title="พันธกิจ" />
          <ol className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4.5">
            {MISSIONS.map((text, i) => {
              const Icon = MISSION_ICONS[i];
              return (
                <li key={text} className={`${card} flex flex-col gap-3 p-5.5`}>
                  <div className="flex items-center justify-between">
                    <span aria-hidden="true" className="font-heading text-[2rem] font-bold leading-none text-transparent [-webkit-text-stroke:1.5px_var(--accent)]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="flex h-10.5 w-10.5 items-center justify-center rounded-xl bg-brand-soft text-brand">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="leading-relaxed text-fg">{text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* History */}
      <section id="history" aria-labelledby="history-title" className={`${section} bg-surface-sunken`}>
        <div className={wrap}>
          <SectionHead id="history-title" kicker="ความเป็นมา" title="ประวัติโรงเรียน" />
          <div className="grid gap-7 lg:grid-cols-[1.25fr_1fr] lg:items-start lg:gap-10">
            <ol className="relative pl-10 before:absolute before:top-2 before:bottom-2 before:left-[9px] before:w-0.5 before:bg-[linear-gradient(var(--accent),var(--brand))]">
              <li className="relative pb-7">
                <span aria-hidden="true" className="absolute top-1.5 -left-[38px] h-4 w-4 rounded-full border-4 border-accent bg-surface-raised" />
                <p className="font-heading text-[0.95rem] font-bold text-accent-text">พ.ศ. 2502</p>
                <h3 className="mt-0.5 mb-2 text-xl font-bold text-heading">ก่อตั้งด้วยความร่วมมือของชาวบ้าน</h3>
                {HISTORY.founding.map((p) => (
                  <p key={p} className="mt-2.5 text-fg first-of-type:mt-0">
                    {p}
                  </p>
                ))}
              </li>
              <li className="relative">
                <span aria-hidden="true" className="absolute top-1.5 -left-[38px] h-4 w-4 rounded-full border-4 border-brand bg-surface-raised" />
                <p className="font-heading text-[0.95rem] font-bold text-accent-text">ปัจจุบัน</p>
                <h3 className="mt-0.5 mb-2 text-xl font-bold text-heading">โรงเรียนบ้านสามแยกในปัจจุบัน</h3>
                <p className="text-fg">{HISTORY.present}</p>
              </li>
            </ol>
            <dl className={`${card} grid gap-4 p-6`}>
              <div className="rounded-xl bg-surface-sunken p-4">
                <dt className="text-sm text-fg-muted">ที่ดินเริ่มต้น บริจาคโดย</dt>
                <dd className="mt-0.5 font-heading text-lg font-bold text-heading">{HISTORY.landDonation.donor}</dd>
                <dd className="text-[0.95rem] text-fg">{HISTORY.landDonation.area}</dd>
              </div>
              <div className="rounded-xl bg-surface-sunken p-4">
                <dt className="text-sm text-fg-muted">พื้นที่โรงเรียนปัจจุบัน</dt>
                <dd className="mt-0.5 font-heading text-lg font-bold text-heading">9 ไร่ 2 งาน 77 ตารางวา</dd>
              </div>
              <div className="rounded-xl border border-border p-4">
                <dt className="font-heading font-bold text-heading">เขตพื้นที่บริการ</dt>
                <dd className="mt-0.5 text-[0.95rem] text-fg">{HISTORY.serviceArea}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Site plan */}
      <section id="site-map" aria-labelledby="site-map-heading" className={section}>
        <div className={wrap}>
          <SectionHead
            id="site-map-heading"
            kicker="ภายในโรงเรียน"
            title="ผังบริเวณโรงเรียน"
            text="อาคารและสถานที่ภายในโรงเรียนบ้านสามแยก เลือกหมายเลขหรือชื่อสถานที่เพื่อดูตำแหน่ง"
          />
          <SiteMap />
        </div>
      </section>

      {/* Director and source documents */}
      <section id="more" aria-labelledby="more-title" className={`${section} pt-0 md:pt-0`}>
        <div className={wrap}>
          <SectionHead id="more-title" kicker="ผู้บริหารและเอกสาร" title="ข้อมูลเพิ่มเติม" />
          <div className="grid gap-5 lg:grid-cols-2">
            <div className={`${card} flex items-center gap-5 p-5.5`}>
              {director && (
                <Image
                  src={driveImageUrl(director.photoUrl, 300)}
                  alt={th.director.photoAlt(director.name)}
                  width={112}
                  height={140}
                  className="h-35 w-28 shrink-0 rounded-xl object-cover object-top"
                />
              )}
              <div>
                <p className="font-heading text-[0.95rem] font-semibold text-accent-text">ผู้อำนวยการโรงเรียน</p>
                <p className="font-heading text-xl font-bold text-heading">{director?.name ?? th.director.role}</p>
                <Link
                  href={localizePath(lang, '/staff-gallery')}
                  className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg border border-border-strong bg-surface-raised px-4 py-2 font-heading text-[0.95rem] font-semibold text-brand transition-colors hover:bg-brand-soft"
                >
                  ทำเนียบบุคลากร
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className={`${card} grid gap-3 p-5.5`}>
              <h3 className="font-heading text-base font-bold text-heading">เอกสารต้นฉบับ</h3>
              {[
                { title: 'ประวัติโรงเรียน', meta: 'ข้อมูลทั่วไปและผังบริเวณ', url: ABOUT_PDFS.history },
                { title: 'วิสัยทัศน์และพันธกิจ', meta: 'วิสัยทัศน์ พันธกิจ', url: ABOUT_PDFS.vision },
              ].map((doc) => (
                <a
                  key={doc.url}
                  href={doc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3.5 rounded-xl border border-border p-3 transition-colors hover:border-brand hover:bg-brand-soft"
                >
                  <span aria-hidden="true" className="flex h-13 w-11 shrink-0 items-center justify-center rounded-lg bg-[#fde8e8] font-heading text-[0.7rem] font-bold text-[#b42318] dark:bg-[#3d1a1a] dark:text-[#fda29b]">
                    PDF
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-heading font-semibold text-heading">{doc.title}</span>
                    <span className="block text-sm text-fg-muted">{doc.meta}</span>
                  </span>
                  <ExternalLink className="h-5 w-5 shrink-0 text-brand" aria-hidden="true" />
                  <span className="sr-only">{newTab}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
