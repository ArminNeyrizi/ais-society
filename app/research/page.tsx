import type { Metadata } from 'next';
import ResearchHub from './research-hub';

export const metadata: Metadata = {
  title: 'Research | برنامه‌های پژوهشی AIS',
  description: 'Explore AIS research initiatives: Artificial General Intelligence and Physical AI. برنامه‌های تحقیقاتی هوش مصنوعی عمومی و هوش مصنوعی فیزیکی AIS.',
};

export default function ResearchPage() {
  return <ResearchHub />;
}
