import type { Metadata } from 'next';
import Blog from '../blog';
import { post } from '../posts';
export const metadata: Metadata = { title: post.fa.title, description: post.fa.summary, openGraph: { type: 'article', title: post.fa.title, description: post.fa.summary, publishedTime: post.date } };
export default function ArticlePage() { return <Blog article/>; }
