import type { ReactNode } from 'react';
import ThaiOnlyNotice from '@/components/i18n/ThaiOnlyNotice';
import { getDictionary } from '@/dictionaries';

/**
 * Wrapper for English pages whose content exists only in Thai (official documents, Drive files, staff
 * names): keeps the English header/footer, marks the content `lang="th"` for assistive technology and
 * shows a notice linking to the Thai page. Used by app/(en)/en/(thai-content)/layout.tsx; Phase 4 moves
 * each page out of that group once its content is translated.
 */
export default function ThaiContentInEnglish({ children }: { children: ReactNode }) {
  const { thaiOnly } = getDictionary('en');
  return (
    <>
      <ThaiOnlyNotice note={thaiOnly.note} linkLabel={thaiOnly.switchLabel} />
      <div lang="th">{children}</div>
    </>
  );
}
