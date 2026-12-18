import type { Metadata } from 'next';
import Blog from './blog';
export const metadata: Metadata = { title: 'Blog | وبلاگ', description: 'مقاله‌های علمی، یادداشت‌های آموزشی و آزمایش‌های تعاملی AIS.' };
export default function BlogPage() { return <Blog article={false}/>; }
