import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, MonitorPlay, PlayCircle } from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import { getDictionary } from '@/dictionaries';
import { FLOWCHART, getSubjects, subjectPath } from '@/lib/elearning';
import { localizePath, type Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';

export const metadata = (lang: Locale) =>
  pageMetadata(lang, {
    title: { th: 'คลังบทเรียนออนไลน์', en: 'Online lessons' },
    description: getDictionary(lang).eLearning.description,
    path: '/e-learning',
    translated: true,
  });

/** Lesson titles listed on a subject card before "and N more". */
const PREVIEW_LESSONS = 3;

interface CardProps {
  href: string;
  icon: ReactNode;
  name: string;
  meta: string;
  /** Lesson titles; `generated` marks a "Lesson N" label in the page language. */
  lessons: { text: string; generated?: boolean }[];
  more?: string;
  enter: string;
  contentLang?: string;
}

function SubjectCard({ href, icon, name, meta, lessons, more, enter, contentLang }: CardProps) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col rounded-2xl border border-border bg-surface-raised p-6 shadow-card transition-colors hover:border-brand"
    >
      <span className="flex items-start gap-4">
        <span
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-primary group-hover:text-primary-fg"
        >
          {icon}
        </span>
        <span className="min-w-0">
          <h3 lang={contentLang} className="font-heading text-xl font-bold leading-snug text-heading group-hover:text-brand">
            {name}
          </h3>
          <span className="mt-0.5 block text-sm font-semibold text-fg-muted">{meta}</span>
        </span>
      </span>
      <ul className="mt-5 space-y-2 border-t border-border pt-4 text-fg">
        {lessons.map((lesson, i) => (
          <li key={i} className="flex gap-2 leading-snug">
            <PlayCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
            <span lang={lesson.generated ? undefined : contentLang} className="line-clamp-2">
              {lesson.text}
            </span>
          </li>
        ))}
      </ul>
      {more && <p className="mt-2 pl-6 text-sm text-fg-muted">{more}</p>}
      <span className="mt-auto flex items-center justify-between gap-3 pt-6 font-heading text-sm font-semibold text-brand">
        {enter}
        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" aria-hidden="true" />
      </span>
    </Link>
  );
}

/**
 * /e-learning: one card per Drive subject plus the Flowchart lesson. Subject names and lesson
 * titles are the school's Thai text on both languages.
 */
export default async function ELearningPage({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const t = dict.eLearning;
  const subjects = await getSubjects();
  const contentLang = lang === 'th' ? undefined : 'th';
  const lessonTotal = subjects.reduce((sum, subject) => sum + subject.lessons.length, 0) + 1;

  return (
    <div className="bg-surface pb-20">
      <PageHero
        crumbs={[{ label: dict.nav.home, href: localizePath(lang, '/') }, { label: dict.nav.eLearning }]}
        breadcrumbLabel={dict.common.breadcrumb}
        kicker={dict.nav.eLearning}
        title={t.title}
      >
        <p className="mt-3 max-w-[56ch] text-lg text-on-inverse">{t.intro}</p>
        <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 font-heading text-sm font-semibold text-white ring-1 ring-white/15">
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          {t.stats(subjects.length + 1, lessonTotal)}
        </p>
        {t.contentNote && <p className="mt-4 text-sm text-on-inverse-muted">{t.contentNote}</p>}
      </PageHero>

      <section aria-labelledby="subjects-title" className="mx-auto max-w-7xl px-5 pt-12 md:px-8 md:pt-16">
        <h2 id="subjects-title" className="mb-6 text-[clamp(1.4rem,2.6vw,1.8rem)] font-bold text-heading">
          {t.subjectsTitle}
        </h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subject) => {
            const hidden = subject.lessons.length - PREVIEW_LESSONS;
            return (
              <li key={subject.name}>
                <SubjectCard
                  href={localizePath(lang, subjectPath(subject.name))}
                  icon={<BookOpen className="h-6 w-6" />}
                  name={subject.name}
                  meta={t.lessonCount(subject.lessons.length)}
                  lessons={subject.lessons
                    .slice(0, PREVIEW_LESSONS)
                    .map((lesson) =>
                      lesson.untitled ? { text: t.lesson(lesson.number), generated: true } : { text: lesson.title },
                    )}
                  more={hidden > 0 ? t.moreLessons(hidden) : undefined}
                  enter={t.enter}
                  contentLang={contentLang}
                />
              </li>
            );
          })}
          <li>
            <SubjectCard
              href={localizePath(lang, FLOWCHART.path)}
              icon={<MonitorPlay className="h-6 w-6" />}
              name={FLOWCHART.subject}
              meta={t.interactive}
              lessons={[{ text: FLOWCHART.title }]}
              enter={t.enter}
              contentLang={contentLang}
            />
          </li>
        </ul>
        {subjects.length === 0 && (
          <p className="mt-6 rounded-xl border border-dashed border-border-strong p-6 text-fg-muted">{t.empty}</p>
        )}
      </section>
    </div>
  );
}
