'use client';

import { sharedContent } from '@/content/shared';
import { useT } from '@/lib/i18n';

export default function SkipLink() {
  const { t } = useT();
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:top-2 focus:left-2 focus:p-4 focus:bg-white focus:text-navy-900"
    >
      {t(sharedContent.layout.labelSkipToMainContent)}
    </a>
  );
}
