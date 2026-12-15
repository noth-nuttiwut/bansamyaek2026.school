import type { Dictionary } from '@/dictionaries';
import { driveImageUrl } from '@/lib/driveFiles';
import { formatDate, type Locale } from '@/lib/i18n';
import type { NewsItem } from '@/lib/news';
import type { NewsCardData } from './NewsCard';

/** Card data for a news item: dates and labels formatted on the server, cover as an image URL. */
export function toNewsCardData(item: NewsItem, lang: Locale, dict: Dictionary): NewsCardData {
  return {
    id: item.id,
    title: item.title,
    date: item.date,
    dateLabel: formatDate(lang, item.date),
    category: item.category,
    categoryLabel: dict.news.categories[item.category],
    summary: item.summary,
    url: item.url,
    coverSrc: item.cover ? driveImageUrl(`https://drive.google.com/file/d/${item.cover}/view`, 1200) : undefined,
  };
}
