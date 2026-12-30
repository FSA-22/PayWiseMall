import type { Metadata } from 'next';
import { ProductsPage } from '@/components/products/ProductsPage';

const productsDescription =
  'Preview the PayWise Mall marketplace design with illustrative product, vendor, and price examples that are not live listings.';

export const metadata: Metadata = {
  title: 'Products',
  description: productsDescription,
  alternates: {
    canonical: '/products',
  },
  openGraph: {
    title: 'Products',
    description: productsDescription,
    url: '/products',
    siteName: 'PayWise Mall',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Products',
    description: productsDescription,
  },
  robots: {
    index: false,
    follow: true,
  },
};

type ProductsSearchParams = {
  searchParams: Promise<{
    [key: string]: string | string[] | undefined;
  }>;
};

export default async function Products({ searchParams }: ProductsSearchParams) {
  const search = (await searchParams).search;
  const initialSearchTerm = Array.isArray(search)
    ? (search[0] ?? '')
    : (search ?? '');

  return <ProductsPage initialSearchTerm={initialSearchTerm} />;
}
