import type { Metadata } from 'next';
import HomeHero from '@/components/home/HomeHero';
import QuickLinks from '@/components/home/QuickLinks';
import LatestNews from '@/components/home/LatestNews';
import DirectorMessage from '@/components/home/DirectorMessage';
import SchoolIdentity from '@/components/home/SchoolIdentity';
import ActivityMosaic from '@/components/home/ActivityMosaic';
import VideoBand from '@/components/home/VideoBand';
import VisitContact from '@/components/home/VisitContact';
import { getDictionary } from '@/dictionaries';
import type { Locale } from '@/lib/i18n';
import { pageMetadata } from '@/lib/seo';

export function metadata(lang: Locale): Metadata {
  const { meta } = getDictionary(lang);
  // The home title is complete on its own; skip the layout's "| site name" template.
  return {
    ...pageMetadata(lang, { title: meta.homeTitle, description: meta.description, path: '/', translated: true }),
    title: { absolute: meta.homeTitle },
  };
}

export default function HomePage({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  return (
    <div className="bg-surface">
      <HomeHero lang={lang} dict={dict} />
      <QuickLinks lang={lang} dict={dict} />
      <LatestNews lang={lang} dict={dict} />
      <DirectorMessage dict={dict} />
      <SchoolIdentity lang={lang} dict={dict} />
      <ActivityMosaic lang={lang} dict={dict} />
      <VideoBand lang={lang} dict={dict} />
      <VisitContact dict={dict} />
    </div>
  );
}
