import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import { PersonName } from '@/components/staff/StaffCard';
import { getDictionary } from '@/dictionaries';
import { localizePath, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { departmentPath, getStaff, portraitSrc, type StaffMember } from '@/lib/staff';

export const metadata = (lang: Locale) => {
  const { staff } = getDictionary(lang);
  return pageMetadata(lang, {
    title: { th: 'บุคลากรแยกตามกลุ่มงาน', en: 'Staff by department' },
    description: staff.byDepartmentDescription,
    path: '/staff',
    translated: true,
  });
};

function PersonRow({ member, role, eager }: { member: StaffMember; role: string; eager: boolean }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-surface-raised p-3">
      <div className="relative aspect-[3/4] w-16 shrink-0 overflow-hidden rounded-lg bg-surface-sunken">
        <Image
          src={portraitSrc(member.photo)}
          alt=""
          fill
          sizes="64px"
          quality={75}
          loading={eager ? 'eager' : 'lazy'}
          className="object-cover object-top"
        />
      </div>
      <div className="min-w-0">
        <p lang="th" className="font-heading font-bold leading-snug text-heading">
          <PersonName name={member.name} />
        </p>
        {member.position && (
          <p lang="th" className="text-sm text-fg-muted">
            {member.position}
          </p>
        )}
        <p className="mt-0.5 text-sm font-semibold text-brand">{role}</p>
      </div>
    </div>
  );
}

/** /staff: every department with its head and assistants on one page, linking to the department pages. */
export default async function StaffByDepartmentPage({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const { staff } = dict;
  const departmentNames = dict.home.about.departments;
  const { departments } = await getStaff();

  return (
    <div className="bg-surface pb-20">
      <PageHero
        crumbs={[
          { label: dict.nav.home, href: localizePath(lang, '/') },
          { label: dict.nav.staff, href: localizePath(lang, '/staff-gallery') },
          { label: staff.byDepartmentTitle },
        ]}
        breadcrumbLabel={dict.common.breadcrumb}
        kicker={dict.nav.staff}
        title={staff.byDepartmentTitle}
      >
        {staff.namesNote && <p className="mt-3 text-sm text-on-inverse-muted">{staff.namesNote}</p>}
      </PageHero>

      <div className="mx-auto max-w-7xl px-5 pt-12 md:px-8 md:pt-16">
        {departments.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border-strong p-6 text-fg-muted">{staff.empty}</p>
        ) : (
          <div className="grid gap-x-8 gap-y-12 lg:grid-cols-2">
            {departments.map((dept, d) => {
              const name = departmentNames[dept.key].title;
              const members = [
                ...(dept.head ? [{ member: dept.head, role: staff.headOf(name) }] : []),
                ...dept.assistants.map((member) => ({ member, role: staff.assistantOf(name) })),
              ];
              return (
                <section key={dept.slug} aria-labelledby={`dept-${dept.slug}`}>
                  <div className="mb-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-1 border-b border-border pb-3">
                    <h2 id={`dept-${dept.slug}`} className="text-[clamp(1.3rem,2.4vw,1.6rem)] font-bold text-heading">
                      {name}
                    </h2>
                    <Link
                      href={localizePath(lang, departmentPath(dept.slug))}
                      className="inline-flex min-h-11 items-center gap-1.5 font-heading text-sm font-semibold text-brand underline-offset-4 hover:underline"
                    >
                      {staff.viewDepartment}
                      <span className="sr-only">: {name}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                  <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {members.map(({ member, role }, i) => (
                      <li key={member.name}>
                        <PersonRow member={member} role={role} eager={d < 2 && i < 2} />
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
