import './globals.css';
import { RootProvider } from 'fumadocs-ui/provider/next';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { docsTranslations } from '@/lib/docs-translations';
export const metadata: Metadata = {
  authors: [{ name: 'Armin' }],
  creator: 'Armin',
  publisher: 'AIS',
  title: { default: 'AIS Documentation', template: '%s | AIS' },
  description: 'مستندات مأموریت، استراتژی و معماری فنی AIS',
  icons: { icon: '/logo.svg' },
};
export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="fa" dir="rtl" suppressHydrationWarning><body dir="rtl" className="flex flex-col min-h-screen"><RootProvider dir="rtl" i18n={{ translations: docsTranslations }}>{children}</RootProvider></body></html>;
}
