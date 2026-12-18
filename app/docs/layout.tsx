import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { source } from '@/lib/source';
import type { ReactNode } from 'react';
import type { Node, Root } from 'fumadocs-core/page-tree';
import { docsNavigationLabel } from '@/components/docs-title';

function localizedNode(node: Node): Node {
  const name = docsNavigationLabel(node.name);
  if (node.type === 'folder') return { ...node, name, children: node.children.map(localizedNode), index: node.index ? { ...node.index, name: docsNavigationLabel(node.index.name) } : undefined };
  return { ...node, name };
}
function localizedTree(tree: Root): Root {
  return { ...tree, name: docsNavigationLabel(tree.name), children: tree.children.map(localizedNode), fallback: tree.fallback ? localizedTree(tree.fallback) : undefined };
}
export default function Layout({ children }: { children: ReactNode }) {
  return <DocsLayout tree={localizedTree(source.getPageTree())} nav={{ title: <span dir="ltr" lang="en" className="inline-flex items-center gap-2 font-semibold"><img src="/logo.svg" width="24" height="24" alt="" className="dark:invert"/>AIS / Docs</span>, url: '/docs' }} links={[{text:<span>وب‌سایت <bdi lang="en" dir="ltr">AIS</bdi></span>,url:'/',external:true},{text:'وبلاگ',url:'/blog'}]} githubUrl="https://github.com/ArminNeyrizi/ais-society" sidebar={{prefetch:false}}>{children}</DocsLayout>;
}
