// Route entry generated for the bilingual structure; the page lives in views/.
import View, { metadata, staticParams } from '@/views/e-learning-subject';

type Props = { params: Promise<{ subject: string }> };

export const generateStaticParams = staticParams;
export const generateMetadata = ({ params }: Props) => metadata('th', params);

export default function Page({ params }: Props) {
  return <View lang="th" params={params} />;
}
