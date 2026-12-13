import Link from 'next/link';
import { Facebook, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import type { Dictionary } from '@/dictionaries';
import { localizePath, type Locale } from '@/lib/i18n';
import { SITE_CONFIG } from '@/lib/siteConfig';

const linkStyle = 'underline-offset-4 transition-colors hover:text-white hover:underline';
const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

export default function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  const { footer, common, nav } = dict;
  const href = (path: string) => localizePath(lang, path);
  // External sites are Thai-language government services.
  const thaiSite = lang === 'th' ? {} : { hrefLang: 'th' };

  return (
    <footer className="bg-surface-inverse pt-16 pb-8 text-on-inverse-muted">
      <div className="mx-auto grid max-w-7xl grid-cols-1 px-5 md:px-8 gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="mb-1 font-heading text-2xl font-bold text-white">{common.schoolName}</p>
          <p lang={lang === 'th' ? 'en' : 'th'} className="mb-4 text-sm">{common.schoolNameAlt}</p>
          <p className="mb-6 max-w-sm leading-relaxed">{footer.tagline}</p>
          <div className="flex gap-3">
            <Link
              href={SITE_CONFIG.social.facebook}
              {...external}
              aria-label={`${footer.facebook} ${common.newTab}`}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-band-cta"
            >
              <Facebook className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              href={SITE_CONFIG.social.youtube}
              {...external}
              aria-label={`${footer.youtube} ${common.newTab}`}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-band-cta"
            >
              <Youtube className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div>
          <h2 className="mb-5 font-semibold text-white">{footer.contactHeading}</h2>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={SITE_CONFIG.contact.phoneHref} className={`flex items-start gap-2 ${linkStyle}`}>
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-band-accent" aria-hidden="true" />
                {SITE_CONFIG.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className={`flex items-start gap-2 break-all ${linkStyle}`}>
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-band-accent" aria-hidden="true" />{SITE_CONFIG.contact.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-band-accent" aria-hidden="true" />{footer.location}
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-5 font-semibold text-white">{common.schoolName}</h2>
          <ul className="space-y-3 text-sm">
            <li><Link href={href('/about')} className={linkStyle}>{nav.about}</Link></li>
            <li><Link href={href('/ita/O7')} className={linkStyle}>{nav.news}</Link></li>
            <li><Link href={href('/announcements')} className={linkStyle}>{dict.announcements.title}</Link></li>
            <li><Link href={href('/staff-gallery')} className={linkStyle}>{nav.staff}</Link></li>
            <li><Link href={href('/gallery')} className={linkStyle}>{nav.gallery}</Link></li>
            <li><Link href={href('/ita')} className={linkStyle}>{footer.itaLink}</Link></li>
            <li><Link href={href('/ita/O10')} className={linkStyle}>{footer.privacy}</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="mb-5 font-semibold text-white">{footer.servicesHeading}</h2>
          <ul className="space-y-3 text-sm">
            <li><Link {...external} {...thaiSite} href={SITE_CONFIG.social.chon2} className={linkStyle}>{footer.chon2}</Link></li>
            <li><Link {...external} {...thaiSite} href={SITE_CONFIG.social.amss} className={linkStyle}>AMSS++</Link></li>
            <li><Link {...external} {...thaiSite} href={SITE_CONFIG.social.emoney} className={linkStyle}>E-Money</Link></li>
            <li><Link href={href('/e-learning')} className={linkStyle}>{nav.eLearning}</Link></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl px-5 md:px-8">
        <div className="h-[3px] rounded-full bg-gradient-to-r from-mark-2 to-mark" aria-hidden="true" />
        <p className="pt-6 text-center text-sm">© {year} <span lang="th">โรงเรียนบ้านสามแยก</span> · <span lang="en">Bansamyaek School</span></p>
      </div>
    </footer>
  );
}
