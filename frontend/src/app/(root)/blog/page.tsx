import type { Metadata } from 'next';
import { BlogPage } from '@/components/blog/BlogPage';

const blogDescription =
  'Read practical guides to exploring products, understanding vendor storefronts, and saving towards products you choose on PayWise Mall.';

export const metadata: Metadata = {
  title: 'Blog',
  description: blogDescription,
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Blog',
    description: blogDescription,
    url: '/blog',
    siteName: 'PayWise Mall',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Blog',
    description: blogDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Blog() {
  return <BlogPage />;
}
