import type { Metadata } from 'next';
import ResearchProgram from '../research/research-program';
import { science } from '../research/program-data';

export const metadata: Metadata = {
  title: 'AI for Science | برنامه پژوهشی AIS',
  description: 'برنامه پیشنهادی پژوهش AI در علم، مدل‌سازی، شبیه‌سازی و کشف علمی بازتولیدپذیر.',
};

export default function Page() { return <ResearchProgram program={science} />; }
