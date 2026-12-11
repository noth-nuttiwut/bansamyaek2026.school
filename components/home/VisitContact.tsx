import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import MapEmbed from '@/components/home/MapEmbed';
import SectionHeading from '@/components/home/SectionHeading';
import VideoPresentation from '@/components/home/VideoPresentation';
import type { Dictionary } from '@/dictionaries';
import { SITE_CONFIG } from '@/lib/siteConfig';

const iconBox = 'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand';

/** Video, contact details and map. `id="contact"` is the target of the "Contact" menu item. */
export default function VisitContact({ dict }: { dict: Dictionary }) {
  const { visit } = dict.home;

  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 md:px-8 md:py-20">
      <SectionHeading id="contact-title" kicker={visit.kicker} title={visit.title} />
      <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <h3 className="mb-3 font-heading text-lg font-bold text-heading">{visit.videoTitle}</h3>
          <VideoPresentation title={visit.videoTitle} />
        </div>
        <div className="flex flex-col gap-6">
          <dl className="grid gap-4">
            <div className="flex gap-3">
              <span className={iconBox}><MapPin className="h-5 w-5" aria-hidden="true" /></span>
              <div>
                <dt className="font-heading text-sm font-semibold text-fg-muted">{visit.addressLabel}</dt>
                {/* The postal address is official Thai text; it is not translated. */}
                <dd lang="th" className="text-fg">{SITE_CONFIG.contact.address}</dd>
              </div>
            </div>
            <div className="flex gap-3">
              <span className={iconBox}><Phone className="h-5 w-5" aria-hidden="true" /></span>
              <div>
                <dt className="font-heading text-sm font-semibold text-fg-muted">{visit.phoneLabel}</dt>
                <dd><a href={SITE_CONFIG.contact.phoneHref} className="text-fg underline-offset-4 hover:text-brand hover:underline">{SITE_CONFIG.contact.phoneDisplay}</a></dd>
              </div>
            </div>
            <div className="flex gap-3">
              <span className={iconBox}><Mail className="h-5 w-5" aria-hidden="true" /></span>
              <div className="min-w-0">
                <dt className="font-heading text-sm font-semibold text-fg-muted">{visit.emailLabel}</dt>
                <dd className="break-all">
                  <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-fg underline-offset-4 hover:text-brand hover:underline">
                    {SITE_CONFIG.contact.email}
                  </a>
                </dd>
              </div>
            </div>
          </dl>
          <div>
            <MapEmbed src={SITE_CONFIG.contact.mapUrl} labels={{ title: visit.mapTitle, button: visit.mapButton, hint: visit.mapHint }} />
            <a
              href={SITE_CONFIG.contact.mapsPlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand underline-offset-4 hover:underline"
            >
              {visit.openInMaps}
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">{dict.common.newTab}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
