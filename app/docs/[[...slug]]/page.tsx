import { source } from '@/lib/source';
import { DocsPage, DocsTitle, DocsDescription, DocsBody } from 'fumadocs-ui/layouts/docs/page';
import { bidiMdxComponents } from '@/components/bidi-mdx';
import { BidiRuns } from '@/components/bidi-text';
import { DocsTitleText, docsNavigationLabel } from '@/components/docs-title';
import { notFound } from 'next/navigation';
import { EcosystemDiagram, CoreDiagram, AgentDiagram, RoadmapDiagram, GrowthDiagram } from '@/components/diagrams';
type Props = { params: Promise<{slug?: string[]}> };
export default async function Page({ params }: Props) {
  const page = source.getPage((await params).slug);
  if (!page) notFound();
  const MDX = page.data.body;
  return <DocsPage toc={page.data.toc.map(item => ({ ...item, title: docsNavigationLabel(item.title) }))}><DocsTitle><DocsTitleText>{page.data.title}</DocsTitleText></DocsTitle><DocsDescription><BidiRuns>{page.data.description ?? ''}</BidiRuns></DocsDescription><p className="text-sm text-fd-muted-foreground" lang="en" dir="ltr" data-ais-bidi="block">Author: Armin</p><DocsBody><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({'@context':'https://schema.org','@type':'TechArticle',headline:page.data.title,description:page.data.description,author:{'@type':'Person',name:'Armin'},publisher:{'@type':'Organization',name:'AIS'}}).replace(/</g,'\\u003c')}}/><MDX components={{...bidiMdxComponents,EcosystemDiagram,CoreDiagram,AgentDiagram,RoadmapDiagram,GrowthDiagram}}/></DocsBody></DocsPage>;
}
export function generateStaticParams() { return source.generateParams(); }
export async function generateMetadata({params}: Props) {
  const page = source.getPage((await params).slug);
  if (!page) notFound();
  return { title: page.data.title, description: page.data.description, authors: [{name:'Armin'}], creator:'Armin', publisher:'AIS' };
}
