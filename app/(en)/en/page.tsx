// Route entry generated for the bilingual structure; the page lives in views/.
import HomePage, { metadata } from '@/views/home';

// Drive-backed sections (news, director, photos) refresh with the same cadence as the data fetches.
export const revalidate = 600;
export const generateMetadata = () => metadata('en');

export default function Page() {
  return <HomePage lang="en" />;
}
