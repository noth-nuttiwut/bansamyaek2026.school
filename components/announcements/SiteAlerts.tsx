import Link from 'next/link';
import { ArrowRight, Info, TriangleAlert } from 'lucide-react';
import type { Dictionary } from '@/dictionaries';
import { getActiveAlerts } from '@/lib/announcements';
import { localizePath, type Locale } from '@/lib/i18n';
import AlertDismissButton from './AlertDismissButton';
import { hideDismissedScript } from './alertDismissal';

/**
 * Notices under the header on every page, edited by teachers in the announcements sheet. Urgent notices
 * cannot be dismissed; informational ones can (remembered on the device). Server-rendered, so there is
 * no layout shift. The text is Thai on both language versions.
 */
export default async function SiteAlerts({ lang, labels, newTab }: { lang: Locale; labels: Dictionary['alerts']; newTab: string }) {
  const alerts = await getActiveAlerts();
  if (alerts.length === 0) return null;

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: hideDismissedScript }} />
      <section aria-label={labels.region}>
        {alerts.map((alert) => {
          const urgent = alert.level === 'urgent';
          const href = alert.url?.startsWith('/') ? localizePath(lang, alert.url) : alert.url;
          const external = href?.startsWith('http');
          return (
            <div
              key={alert.id}
              data-alert-id={urgent ? undefined : alert.id}
              className={urgent ? 'bg-primary text-primary-fg' : 'border-b border-border bg-accent-soft text-fg'}
            >
              <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-1 px-5 py-2 md:px-8">
                <p className="flex min-w-0 flex-[1_1_20rem] flex-wrap items-center gap-x-3 gap-y-1.5 py-1.5">
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-0.5 font-heading text-sm font-bold ${
                      urgent ? 'bg-primary-fg text-primary' : 'bg-accent text-accent-fg'
                    }`}
                  >
                    {urgent ? <TriangleAlert className="h-4 w-4" aria-hidden="true" /> : <Info className="h-4 w-4" aria-hidden="true" />}
                    {urgent ? labels.urgent : labels.info}
                  </span>
                  <span id={`alert-${alert.id}`} lang="th" className="font-medium leading-relaxed">{alert.text}</span>
                </p>
                <div className="flex items-center gap-1">
                  {href && (
                    <Link
                      href={href}
                      aria-describedby={`alert-${alert.id}`}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className={`inline-flex min-h-11 items-center gap-1.5 font-heading font-semibold underline underline-offset-4 ${
                        urgent ? 'text-primary-fg' : 'text-accent-text'
                      }`}
                    >
                      {labels.more}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      {external && <span className="sr-only">{newTab}</span>}
                    </Link>
                  )}
                  {!urgent && <AlertDismissButton id={alert.id} label={labels.dismiss} />}
                </div>
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
}
