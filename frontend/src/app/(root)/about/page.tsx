import type { Metadata } from 'next';
import { AboutPage } from '@/components/about/AboutPage';

const aboutDescription =
  'Learn about PayWise Mall, an online marketplace connecting customers with participating vendors and supporting savings towards selected products.';

export const metadata: Metadata = {
  title: 'About Us',
  description: aboutDescription,
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Us',
    description: aboutDescription,
    url: '/about',
    siteName: 'PayWise Mall',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'About Us',
    description: aboutDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function About() {
  return <AboutPage />;
}
