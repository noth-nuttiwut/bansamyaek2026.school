import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ExternalLink, Users } from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import { FeaturedPerson, PersonName, StaffCard } from '@/components/staff/StaffCard';
import { getDictionary } from '@/dictionaries';
import { getDriveFileId } from '@/lib/driveFiles';
import { getBoardImage } from '@/lib/googleDrive';
import { localizePath, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';
import { departmentPath, getStaff, posterSrc } from '@/lib/staff';

export const metadata = (lang: Locale) => {
  const { staff } = getDictionary(lang);
  return pageMetadata(lang, {
    title: { th: 'ทำเนียบบุคลากร', en: 'Staff directory' },
    description: staff.description,
    path: '/staff-gallery',
    translated: true,
  });
};

const sectionTitle = 'mb-6 text-[clamp(1.4rem,2.6vw,1.8rem)] font-bold text-heading';

/**
 * /staff-gallery (menu "บุคลากร"): director, everyone with their position and departments, the four
 * departments, and the official staff poster. Names and positions are Thai on both languages.
 */
export default async function StaffDirectoryPage({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const { staff } = dict;
  const departmentNames = dict.home.about.departments;
  const [{ director, departments, people }, board] = await Promise.all([getStaff(), getBoardImage()]);
  const posterId = board[0] ? getDriveFileId(board[0].url) : undefined;
  const headcount = people.length + (director ? 1 : 0);

  return (
    <div className="bg-surface pb-20">
      <PageHero
        crumbs={[{ label: dict.nav.home, href: localizePath(lang, '/') }, { label: dict.nav.staff }]}
        breadcrumbLabel={dict.common.breadcrumb}
        kicker={dict.nav.staff}
        title={staff.title}
      >
        <p className="mt-3 max-w-[56ch] text-lg text-on-inverse">{staff.intro}</p>
        {headcount > 0 && (
          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 font-heading text-sm font-semibold text-white ring-1 ring-white/15">
            <Users className="h-4 w-4" aria-hidden="true" />
            {staff.stats(headcount, departments.length)}
          </p>
        )}
        {staff.namesNote && <p className="mt-4 text-sm text-on-inverse-muted">{staff.namesNote}</p>}
      </PageHero>

      <div className="mx-auto max-w-7xl space-y-14 px-5 pt-12 md:space-y-20 md:px-8 md:pt-16">
        {headcount === 0 && <p className="rounded-xl border border-dashed border-border-strong p-6 text-fg-muted">{staff.empty}</p>}

        {director && (
          <section aria-labelledby="director-title">
            <h2 id="director-title" className={sectionTitle}>
              {staff.directorTitle}
            </h2>
            <FeaturedPerson
              member={director}
              position={{ text: dict.home.director.role }}
            />
          </section>
        )}

        {people.length > 0 && (
          <section aria-labelledby="people-title">
            <h2 id="people-title" className={sectionTitle}>
              {staff.peopleTitle}
            </h2>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:gap-6 lg:grid-cols-5">
              {people.map((person, i) => (
                <li key={person.name}>
                  <StaffCard
                    member={person}
                    eager={i < 4}
                    roles={person.roles.map((role) => {
                      const name = departmentNames[role.key].title;
                      return {
                        label: role.head ? staff.headOf(name) : staff.assistantOf(name),
                        href: localizePath(lang, departmentPath(role.slug)),
                      };
                    })}
                  />
                </li>
              ))}
            </ul>
          </section>
        )}

        {departments.length > 0 && (
          <section id="departments" aria-labelledby="departments-title" className="scroll-mt-28">
            <h2 id="departments-title" className={sectionTitle}>
              {dict.home.about.departmentsTitle}
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {departments.map((dept) => (
                <li key={dept.slug}>
                  <Link
                    href={localizePath(lang, departmentPath(dept.slug))}
                    className="group flex h-full flex-col rounded-2xl border border-border bg-surface-raised p-5 shadow-card transition-colors hover:border-brand"
                  >
                    <span className="font-heading text-lg font-bold leading-snug text-heading group-hover:text-brand">
                      {departmentNames[dept.key].title}
                    </span>
                    {dept.head && (
                      <span className="mt-2 block text-sm text-fg-muted">
                        {staff.headTitle}:{' '}
                        <span lang="th">
                          <PersonName name={dept.head.name} />
                        </span>
                      </span>
                    )}
                    <span className="mt-auto flex items-center justify-between gap-3 pt-4 font-heading text-sm font-semibold text-brand">
                      {staff.memberCount((dept.head ? 1 : 0) + dept.assistants.length)}
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5">
              <Link
                href={localizePath(lang, '/staff')}
                className="inline-flex min-h-11 items-center gap-2 font-heading text-sm font-semibold text-brand underline underline-offset-4"
              >
                {staff.byDepartmentTitle}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </p>
          </section>
        )}

        {posterId && (
          <section aria-labelledby="poster-title">
            <h2 id="poster-title" className={sectionTitle}>
              {staff.posterTitle}
            </h2>
            <figure className="mx-auto max-w-4xl">
              <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-card">
                <Image
                  src={posterSrc(posterId)}
                  alt={staff.posterAlt}
                  width={2000}
                  height={2000}
                  sizes="(min-width: 960px) 896px, calc(100vw - 40px)"
                  quality={75}
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-3 text-center">
                <a
                  href={`https://drive.google.com/file/d/${posterId}/view`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 font-heading text-sm font-semibold text-brand underline underline-offset-4"
                >
                  {staff.posterOpen}
                  <span className="sr-only"> {dict.common.newTab}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          </section>
        )}
      </div>
    </div>
  );
}
