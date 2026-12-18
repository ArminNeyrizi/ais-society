import type { Metadata } from 'next';
import ResearchProgram from '../research/research-program';
import { infrastructure } from '../research/program-data';

export const metadata: Metadata = {
  title: 'AI Infrastructure | برنامه پژوهشی AIS',
  description: 'برنامه پیشنهادی توسعه زیرساخت محاسباتی، بهره‌وری، مهندسی سخت‌افزار و پژوهش معماری کامپیوتر در ایران.',
};

export default function Page() { return <ResearchProgram program={infrastructure} />; }
