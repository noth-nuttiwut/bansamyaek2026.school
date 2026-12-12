import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { LayoutGrid } from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import { FeaturedPerson, StaffCard } from '@/components/staff/StaffCard';
import { getDictionary } from '@/dictionaries';
import { localizePath, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { DEPARTMENT_KEYS, departmentPath, getStaff, isDepartmentSlug } from '@/lib/staff';

type Params = Promise<{ dept: string }>;

export async function staticParams() {
  return (await getStaff()).departments.map((dept) => ({ dept: dept.slug }));
}

export async function metadata(lang: Locale, params: Params): Promise<Metadata> {
  const { dept } = await params;
  if (!isDepartmentSlug(dept)) return {};
  const key = DEPARTMENT_KEYS[dept];
  const th = getDictionary('th').home.about.departments[key].title;
  const en = getDictionary('en').home.about.departments[key].title;
  return pageMetadata(lang, {
    title: { th: `${th} | บุคลากร`, en: `${en} | Staff` },
    description: getDictionary(lang).staff.departmentDescription(lang === 'th' ? th : en),
    path: departmentPath(dept),
    translated: true,
  });
}

const chip = 'inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border px-4 font-heading text-sm font-semibold transition-colors';
const sectionTitle = 'mb-6 text-[clamp(1.3rem,2.4vw,1.6rem)] font-bold text-heading';

/** /staff/<department>: the head and assistants from the department's Drive folder. */
export default async function StaffDepartmentPage({ lang, params }: { lang: Locale; params: Params }) {
  const { dept: slug } = await params;
  if (!isDepartmentSlug(slug)) notFound();
  const { departments } = await getStaff();
  const dept = departments.find((item) => item.slug === slug);
  if (!dept) notFound();

  const dict = getDictionary(lang);
  const { staff } = dict;
  const departmentNames = dict.home.about.departments;
  const name = departmentNames[dept.key].title;
  const count = (dept.head ? 1 : 0) + dept.assistants.length;

  return (
    <div className="bg-surface pb-20">
      <PageHero
        crumbs={[
          { label: dict.nav.home, href: localizePath(lang, '/') },
          { label: dict.nav.staff, href: localizePath(lang, '/staff-gallery') },
          { label: name },
        ]}
        breadcrumbLabel={dict.common.breadcrumb}
        kicker={dict.home.about.departmentsTitle}
        title={name}
      >
        <p className="mt-3 font-heading text-lg font-semibold text-on-inverse">{staff.memberCount(count)}</p>
        {staff.namesNote && <p className="mt-2 text-sm text-on-inverse-muted">{staff.namesNote}</p>}
      </PageHero>

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <nav aria-label={staff.departmentNav} className="-mx-5 overflow-x-auto px-5 py-6 md:mx-0 md:px-0">
          <ul className="flex gap-2 md:flex-wrap">
            <li>
              <Link
                href={localizePath(lang, '/staff-gallery')}
                className={`${chip} border-border-strong bg-surface-raised text-brand hover:bg-brand-soft`}
              >
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                {staff.allStaff}
              </Link>
            </li>
            {departments.map((item) => {
              const current = item.slug === dept.slug;
              return (
                <li key={item.slug}>
                  <Link
                    href={localizePath(lang, departmentPath(item.slug))}
                    aria-current={current ? 'page' : undefined}
                    className={`${chip} ${
                      current
                        ? 'border-transparent bg-primary text-primary-fg'
                        : 'border-border bg-surface-raised text-fg hover:border-brand hover:text-brand'
                    }`}
                  >
                    {departmentNames[item.key].title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="space-y-12 pt-4 md:space-y-16">
          {dept.head && (
            <section aria-labelledby="head-title">
              <h2 id="head-title" className={sectionTitle}>
                {staff.headTitle}
              </h2>
              <FeaturedPerson
                member={dept.head}
                position={dept.head.position ? { text: dept.head.position, lang: 'th' } : undefined}
                role={staff.headOf(name)}
              />
            </section>
          )}

          {dept.assistants.length > 0 && (
            <section aria-labelledby="assistants-title">
              <h2 id="assistants-title" className={sectionTitle}>
                {staff.assistantsTitle}
              </h2>
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-5">
                {dept.assistants.map((member, i) => (
                  <li key={member.name}>
                    <StaffCard member={member} eager={i < 4} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
