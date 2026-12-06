import { source } from '@/lib/source';
import { DocsPage, DocsTitle, DocsDescription, DocsBody } from 'fumadocs-ui/layouts/docs/page';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import { notFound } from 'next/navigation';
import { EcosystemDiagram, CoreDiagram, AgentDiagram, RoadmapDiagram, GrowthDiagram } from '@/components/diagrams';
type Props = { params: Promise<{slug?: string[]}> };
export default async function Page({ params }: Props) {
  const page = source.getPage((await params).slug);
  if (!page) notFound();
  const MDX = page.data.body;
  return <DocsPage toc={page.data.toc}><DocsTitle>{page.data.title}</DocsTitle><DocsDescription>{page.data.description}</DocsDescription><DocsBody><MDX components={{...defaultMdxComponents,EcosystemDiagram,CoreDiagram,AgentDiagram,RoadmapDiagram,GrowthDiagram}}/></DocsBody></DocsPage>;
}
export function generateStaticParams() { return source.generateParams(); }
export async function generateMetadata({params}: Props) {
  const page = source.getPage((await params).slug);
  if (!page) notFound();
  return { title: page.data.title, description: page.data.description };
}
