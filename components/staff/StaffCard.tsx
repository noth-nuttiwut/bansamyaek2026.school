import Image from 'next/image';
import Link from 'next/link';
import { portraitSrc, type StaffMember } from '@/lib/staff';

export interface RoleLink {
  label: string;
  href: string;
}

const GRID_SIZES = '(min-width: 1280px) 230px, (min-width: 1024px) 18vw, (min-width: 640px) 31vw, 46vw';

/**
 * A Thai full name with each part (title + first name, last name) kept on one line where it fits:
 * the browser's Thai word breaking otherwise splits names such as "ลัม|วุฒิ" in narrow cards.
 */
export function PersonName({ name }: { name: string }) {
  const parts = name.split(' ');
  return parts.map((part, i) => (
    <span key={i}>
      <span className="inline-block">{part}</span>
      {i < parts.length - 1 && ' '}
    </span>
  ));
}

/**
 * Portrait card: photo, name and position (both Thai, from Drive and the staff poster) and links to the
 * person's departments. The photo has empty alt text because the name is printed right below it.
 */
export function StaffCard({ member, roles = [], eager = false }: { member: StaffMember; roles?: RoleLink[]; eager?: boolean }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface-raised shadow-card">
      <div className="relative aspect-[3/4] bg-surface-sunken">
        <Image
          src={portraitSrc(member.photo)}
          alt=""
          fill
          sizes={GRID_SIZES}
          quality={75}
          loading={eager ? 'eager' : 'lazy'}
          className="object-cover object-top"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 lang="th" className="font-heading text-base font-bold leading-snug text-heading md:text-lg">
          <PersonName name={member.name} />
        </h3>
        {member.position && (
          <p lang="th" className="mt-0.5 text-sm text-fg-muted">
            {member.position}
          </p>
        )}
        {roles.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {roles.map((role) => (
              <li key={role.href}>
                <Link
                  href={role.href}
                  className="inline-flex min-h-7 items-center rounded-md bg-brand-soft px-2 py-1 text-xs font-semibold leading-snug text-brand underline-offset-2 hover:underline"
                >
                  {role.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

/**
 * Large card for the director (staff directory) and a department head (department page). The photo is
 * the page's main image, so it loads first. Empty alt text: the name is printed next to the photo.
 */
export function FeaturedPerson({
  member,
  position,
  role,
}: {
  member: StaffMember;
  /** Position text; the director's is translated, everyone else's is Thai from the poster. */
  position?: { text: string; lang?: string };
  /** Department role line, e.g. "หัวหน้างานวิชาการ". */
  role?: string;
}) {
  return (
    <div className="flex max-w-3xl flex-col gap-6 rounded-2xl border border-border bg-surface-raised p-5 shadow-card sm:flex-row sm:items-center md:gap-10 md:p-8">
      <div className="relative mx-auto aspect-[3/4] w-full max-w-[240px] shrink-0 overflow-hidden rounded-xl bg-surface-sunken sm:mx-0 sm:w-56 md:w-64 md:max-w-none">
        <Image
          src={portraitSrc(member.photo)}
          alt=""
          fill
          sizes="(min-width: 768px) 256px, 240px"
          quality={75}
          loading="eager"
          fetchPriority="high"
          className="object-cover object-top"
        />
      </div>
      <div className="text-center sm:text-left">
        <h3 lang="th" className="font-heading text-[clamp(1.4rem,3vw,2rem)] font-bold leading-snug text-heading">
          <PersonName name={member.name} />
        </h3>
        {position && (
          <p lang={position.lang} className="mt-1 font-heading text-lg font-semibold text-accent-text">
            {position.text}
          </p>
        )}
        {role && <p className="mt-3 inline-flex rounded-full bg-brand-soft px-3 py-1 font-heading text-sm font-semibold text-brand">{role}</p>}
      </div>
    </div>
  );
}
