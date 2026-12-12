import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ExternalLink, PlayCircle } from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import FacebookVideo from '@/components/e-learning/FacebookVideo';
import { getDictionary } from '@/dictionaries';
import { facebookEmbedUrl, findSubject, getSubjects, lessonAnchor, subjectPath } from '@/lib/elearning';
import { localizePath, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';

type Params = Promise<{ subject: string }>;

export async function staticParams() {
  return (await getSubjects()).map((subject) => ({ subject: subject.name }));
}

export async function metadata(lang: Locale, params: Params): Promise<Metadata> {
  const subject = findSubject(await getSubjects(), (await params).subject);
  if (!subject) return {};
  const t = getDictionary(lang).eLearning;
  return pageMetadata(lang, {
    title: t.subjectTitle(subject.name),
    description: t.subjectDescription(subject.name),
    path: subjectPath(subject.name),
    translated: true,
  });
}

/**
 * /e-learning/<subject>: every lesson of the subject on one page, each with its own anchor
 * (#lesson-N) so a teacher can share one lesson. Videos are Facebook posts behind a click-to-play
 * poster; the lesson list beside them is plain links.
 */
export default async function ELearningSubjectPage({ lang, params }: { lang: Locale; params: Params }) {
  const subject = findSubject(await getSubjects(), (await params).subject);
  if (!subject) notFound();

  const dict = getDictionary(lang);
  const t = dict.eLearning;
  const contentLang = lang === 'th' ? undefined : 'th';
  const lessonName = (lesson: (typeof subject.lessons)[number]) =>
    lesson.untitled ? { text: t.lesson(lesson.number), lang: undefined } : { text: lesson.title, lang: contentLang };

  return (
    <div className="bg-surface pb-20">
      <PageHero
        crumbs={[
          { label: dict.nav.home, href: localizePath(lang, '/') },
          { label: dict.nav.eLearning, href: localizePath(lang, '/e-learning') },
          { label: subject.name },
        ]}
        breadcrumbLabel={dict.common.breadcrumb}
        kicker={dict.nav.eLearning}
        title={subject.name}
        titleLang={contentLang}
      >
        <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 font-heading text-sm font-semibold text-white ring-1 ring-white/15">
          <PlayCircle className="h-4 w-4" aria-hidden="true" />
          {t.lessonCount(subject.lessons.length)}
        </p>
        {t.contentNote && <p className="mt-4 text-sm text-on-inverse-muted">{t.contentNote}</p>}
      </PageHero>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 pt-10 md:px-8 md:pt-14 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-12">
        {subject.lessons.length > 1 && (
          <nav aria-labelledby="lessons-nav-title" className="lg:order-2">
            <div className="rounded-2xl border border-border bg-surface-raised p-5 shadow-card lg:sticky lg:top-28">
              <h2 id="lessons-nav-title" className="mb-3 font-heading text-base font-bold text-heading">
                {t.lessonsNav}
              </h2>
              <ol className="space-y-1">
                {subject.lessons.map((lesson) => {
                  const name = lessonName(lesson);
                  return (
                    <li key={lesson.number}>
                      <a
                        href={`#${lessonAnchor(lesson)}`}
                        className="flex min-h-11 items-start gap-3 rounded-lg px-2 py-2 text-fg transition-colors hover:bg-brand-soft hover:text-brand"
                      >
                        <span
                          aria-hidden="true"
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-soft font-heading text-sm font-bold text-brand"
                        >
                          {lesson.number}
                        </span>
                        <span lang={name.lang} className="pt-0.5 leading-snug">
                          {name.text}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </div>
          </nav>
        )}

        <div className="min-w-0 space-y-14 lg:order-1">
          {subject.lessons.map((lesson) => {
            const name = lessonName(lesson);
            const embedUrl = facebookEmbedUrl(lesson.url);
            const titleId = `${lessonAnchor(lesson)}-title`;
            return (
              <article key={lesson.number} id={lessonAnchor(lesson)} aria-labelledby={titleId} className="scroll-mt-28">
                {!lesson.untitled && (
                  <p className="mb-1 font-heading text-sm font-semibold text-accent-text">{t.lesson(lesson.number)}</p>
                )}
                <h2 id={titleId} lang={name.lang} className="mb-5 text-[clamp(1.35rem,2.6vw,1.75rem)] font-bold leading-snug text-heading">
                  {name.text}
                </h2>

                {embedUrl ? (
                  <FacebookVideo
                    embedUrl={embedUrl}
                    title={name.text}
                    titleLang={name.lang}
                    labels={{ play: t.play, source: t.playSource, frameTitle: t.videoTitle(name.text) }}
                  />
                ) : null}

                {lesson.url && (
                <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm text-fg-muted">
                  {embedUrl && <p>{t.playNote}</p>}
                  <a
                    href={lesson.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 font-heading font-semibold text-brand underline-offset-4 hover:underline"
                  >
                    {embedUrl ? t.openFacebook : t.openVideo}
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span className="sr-only">{dict.common.newTab}</span>
                  </a>
                </div>
                )}

                {lesson.description && (
                  <p
                    lang={contentLang}
                    className="mt-4 whitespace-pre-line rounded-2xl border border-border border-l-4 border-l-brand bg-surface-raised p-5 leading-relaxed text-fg md:p-6"
                  >
                    {lesson.description}
                  </p>
                )}
              </article>
            );
          })}

          <Link
            href={localizePath(lang, '/e-learning')}
            className="inline-flex min-h-11 items-center gap-2 font-heading font-semibold text-brand underline-offset-4 hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t.allSubjects}
          </Link>
        </div>
      </div>
    </div>
  );
}
