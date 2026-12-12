import type { ReactNode } from 'react';
import { ArrowRight, ExternalLink, Facebook, Mail, MapPin, Navigation, Phone, Youtube, type LucideIcon } from 'lucide-react';
import MapEmbed from '@/components/home/MapEmbed';
import SectionHeading from '@/components/home/SectionHeading';
import type { Dictionary } from '@/dictionaries';
import { SITE_CONFIG } from '@/lib/siteConfig';

interface Action {
  href: string;
  label: string;
  value: ReactNode;
  Icon: LucideIcon;
  external?: boolean;
  breakAnywhere?: boolean;
}

/** Address, call / e-mail / directions actions and the map. `id="contact"` is the "Contact" menu target. */
export default function VisitContact({ dict }: { dict: Dictionary }) {
  const { visit } = dict.home;
  const { contact, social } = SITE_CONFIG;
  const [emailUser, emailDomain] = contact.email.split('@');
  const actions: Action[] = [
    { href: contact.phoneHref, label: visit.phoneLabel, value: contact.phoneDisplay, Icon: Phone },
    {
      href: `mailto:${contact.email}`,
      label: visit.emailLabel,
      // Prefer breaking the address before "@" on narrow screens.
      value: (
        <>
          {emailUser}
          <wbr />@{emailDomain}
        </>
      ),
      Icon: Mail,
      breakAnywhere: true,
    },
    { href: contact.mapsPlaceUrl, label: visit.directionsLabel, value: visit.directionsAction, Icon: Navigation, external: true },
  ];
  const socials = [
    { href: social.facebook, label: 'Facebook', name: dict.footer.facebook, Icon: Facebook },
    { href: social.youtube, label: 'YouTube', name: dict.footer.youtube, Icon: Youtube },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 md:px-8 md:py-22">
      <SectionHeading id="contact-title" kicker={visit.kicker} title={visit.title} />
      <div className="grid gap-5 lg:grid-cols-[1fr_1.25fr] lg:gap-6">
        <div className="relative isolate flex flex-col gap-6 overflow-hidden rounded-[22px] bg-[linear-gradient(160deg,var(--color-band-from),var(--color-band-to))] p-6 text-on-inverse sm:p-7">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -bottom-20 -z-10 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgb(var(--rgb-glow-b)/0.35),transparent_70%)]"
          />
          <div className="flex gap-3">
            <span className="flex h-10.5 w-10.5 shrink-0 items-center justify-center rounded-xl bg-white/10 text-band-accent">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-heading text-xl font-bold text-white">{visit.addressLabel}</h3>
              {/* The postal address is official Thai text; it is not translated. */}
              <p lang="th" className="mt-0.5 text-on-inverse">{contact.address}</p>
            </div>
          </div>

          <ul className="grid gap-2.5">
            {actions.map(({ href, label, value, Icon, external, breakAnywhere }) => (
              <li key={href}>
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="flex min-h-16 items-center gap-3.5 rounded-xl border border-white/12 bg-white/7 px-4 py-3 transition-colors hover:bg-white/14"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-band-ink">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm leading-tight text-on-inverse-muted">{label}</span>
                    <span className={`block font-heading font-semibold leading-snug text-white ${breakAnywhere ? 'text-[0.9rem] [overflow-wrap:anywhere] min-[400px]:text-base' : ''}`}>
                      {value}
                    </span>
                  </span>
                  {external ? (
                    <>
                      <ExternalLink className="ml-auto h-5 w-5 shrink-0 text-on-inverse-muted" aria-hidden="true" />
                      <span className="sr-only">{dict.common.newTab}</span>
                    </>
                  ) : (
                    <ArrowRight className="ml-auto h-5 w-5 shrink-0 text-on-inverse-muted" aria-hidden="true" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div>
            <p className="mb-2 text-sm text-on-inverse-muted">{visit.socialLabel}</p>
            <ul className="flex flex-wrap gap-2.5">
              {socials.map(({ href, label, name, Icon }) => (
                <li key={href}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} ${dict.common.newTab}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 py-2 font-heading text-[0.95rem] font-semibold text-white transition-colors hover:bg-white/18"
                  >
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <MapEmbed
          src={contact.mapUrl}
          labels={{
            title: visit.mapTitle,
            button: visit.mapButton,
            hint: visit.mapHint,
            place: visit.mapPlace,
            name: dict.common.schoolName,
          }}
        />
      </div>
    </section>
  );
}
