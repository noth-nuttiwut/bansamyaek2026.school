// Route entry generated for the bilingual structure; the page lives in views/.
import { notFound } from 'next/navigation';

// Unknown paths render the localized not-found page (with header and footer). The route is static
// (no paths prerendered, rendered on demand) so the response keeps the HTTP 404 status.
export function generateStaticParams() {
  return [];
}

export default function CatchAll() {
  notFound();
}
