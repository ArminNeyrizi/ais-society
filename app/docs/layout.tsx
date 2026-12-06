import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { source } from '@/lib/source';
import type { ReactNode } from 'react';
export default function Layout({ children }: { children: ReactNode }) {
  return <DocsLayout tree={source.getPageTree()} nav={{ title: <span dir="ltr" className="inline-flex items-center gap-2 font-semibold"><img src="/logo.svg" width="24" height="24" alt="" className="dark:invert"/>AIS / Docs</span>, url: '/docs' }} links={[{text:'وب‌سایت AIS',url:'/',external:true}]} githubUrl="https://github.com/ArminNeyrizi/ais-society" sidebar={{prefetch:false}}>{children}</DocsLayout>;
}
