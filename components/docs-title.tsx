import type { ReactNode } from 'react';
import { BidiRuns } from './bidi-text';
import { textDirection } from '@/lib/bidi';

/** Keep bilingual titles readable in detail headings, sidebars and pagination. */
export function DocsTitleText({ children }: { children: string }) {
  const [first, ...rest] = children.split('|').map(part => part.trim());
  const second = rest.join(' | ');
  if (second && textDirection(first).dir === 'rtl' && textDirection(second).dir === 'ltr') {
    return <span className="ais-docs-title-pair" dir="rtl">
      <bdi lang="fa" dir="rtl"><BidiRuns>{first}</BidiRuns></bdi>
      <bdi lang="en" dir="ltr" className="ais-docs-title-translation">{second}</bdi>
    </span>;
  }
  return <bdi {...textDirection(children)}><BidiRuns>{children}</BidiRuns></bdi>;
}

export function docsNavigationLabel(value: ReactNode): ReactNode {
  return typeof value === 'string' ? <DocsTitleText>{value}</DocsTitleText> : value;
}
