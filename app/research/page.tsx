import type { Metadata } from 'next';
import ResearchHub from './research-hub';

export const metadata: Metadata = {
  title: 'Research | برنامه‌های پژوهشی AIS',
  description: 'Explore AIS research initiatives: AGI, Physical AI, Agentic AI, AI for Science, and AI Infrastructure.',
};

export default function ResearchPage() {
  return <ResearchHub />;
}
