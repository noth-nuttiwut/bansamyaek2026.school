// Route entry generated for the bilingual structure; the page lives in views/.
import NotFoundView, { metadata } from '@/views/not-found';

export const generateMetadata = () => metadata('th');

export default function NotFound() {
  return <NotFoundView lang="th" />;
}
