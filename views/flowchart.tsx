import { Lightbulb } from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import FlashLesson from '@/components/e-learning/FlashLesson';
import { getDictionary } from '@/dictionaries';
import { FLOWCHART } from '@/lib/elearning';
import { localizePath, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';

export const metadata = (lang: Locale) =>
  pageMetadata(lang, {
    title: { th: 'นวัตกรรมเรื่อง FlowChart', en: 'Flowchart lesson' },
    description: getDictionary(lang).eLearning.flowchart.description,
    path: FLOWCHART.path,
    translated: true,
  });

/** /e-learning/flowchart: the school's interactive Flash lesson, started on request. */
export default function FlowchartPage({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const t = dict.eLearning.flowchart;
  const contentLang = lang === 'th' ? undefined : 'th';

  return (
    <div className="bg-surface pb-20">
      <PageHero
        crumbs={[
          { label: dict.nav.home, href: localizePath(lang, '/') },
          { label: dict.nav.eLearning, href: localizePath(lang, '/e-learning') },
          { label: FLOWCHART.title },
        ]}
        breadcrumbLabel={dict.common.breadcrumb}
        kicker={FLOWCHART.subject}
        title={FLOWCHART.title}
        titleLang={contentLang}
      >
        <p className="mt-3 max-w-[60ch] text-lg text-on-inverse">{t.intro}</p>
        {dict.eLearning.contentNote && <p className="mt-4 text-sm text-on-inverse-muted">{dict.eLearning.contentNote}</p>}
      </PageHero>

      <div className="mx-auto max-w-5xl space-y-8 px-5 pt-10 md:px-8 md:pt-14">
        <FlashLesson
          file={FLOWCHART.file}
          title={FLOWCHART.title}
          titleLang={contentLang}
          labels={{
            start: t.start,
            size: t.size(FLOWCHART.downloadMb),
            loading: t.loading,
            ready: t.ready,
            error: t.error,
            unsupported: t.unsupported,
            retry: t.retry,
            player: t.playerLabel,
          }}
        />

        <section aria-labelledby="tips-title" className="rounded-2xl border border-border bg-brand-soft p-6">
          <h2 id="tips-title" className="mb-3 flex items-center gap-2 font-heading text-base font-bold text-heading">
            <Lightbulb className="h-5 w-5 text-brand" aria-hidden="true" />
            {t.tipsTitle}
          </h2>
          <ul className="list-disc space-y-1.5 pl-5 text-fg">
            {t.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
