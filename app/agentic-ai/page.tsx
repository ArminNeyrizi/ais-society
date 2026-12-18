import type { Metadata } from 'next';
import ResearchProgram from '../research/research-program';
import { agentic } from '../research/program-data';

export const metadata: Metadata = {
  title: 'Agentic AI | برنامه پژوهشی AIS',
  description: 'برنامه پیشنهادی AIS برای پژوهش عامل‌های هوشمند، ارزیابی، استفاده از ابزار و AIS Agent Runtime.',
};

export default function Page() { return <ResearchProgram program={agentic} />; }
