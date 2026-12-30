'use client';

import { useMemo, useState } from 'react';
import {
  demoProducts,
  demoPromotions,
  getProductCategoryName,
  productCollections,
} from '@/data/products';
import type { DemoProduct, ProductCategoryId } from '@/types/product';
import { BrandShowcase } from './BrandShowcase';
import {
  MarketplaceFeatureBanner,
  VendorPromotionBanner,
} from './MarketplaceBanner';
import { ProductCategorySection } from './ProductCategorySection';
import { ProductCollectionGrid } from './ProductCollectionGrid';
import { ProductDemoNotice } from './ProductDemoNotice';
import { MarketplaceHighlights } from './MarketplaceHighlights';
import { ProductSearchFilters, type ProductSortOrder } from './ProductSearchFilters';
import { PromotionSection } from './PromotionSection';

type ProductCatalogProps = {
  initialSearchTerm?: string;
};

function matchesQuery(product: DemoProduct, query: string) {
  const searchableText =
    `${product.name} ${getProductCategoryName(product.category)} ${product.vendor} ${product.badge}`.toLowerCase();

  return searchableText.includes(query);
}

export function ProductCatalog({
  initialSearchTerm = '',
}: ProductCatalogProps) {
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const [activeCategory, setActiveCategory] = useState<
    ProductCategoryId | 'all'
  >('all');
  const [sortOrder, setSortOrder] = useState<ProductSortOrder>('featured');

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    const filtered = demoProducts.filter(
      (product) =>
        (activeCategory === 'all' || product.category === activeCategory) &&
        (query.length === 0 || matchesQuery(product, query)),
    );

    if (sortOrder === 'price-ascending') {
      return [...filtered].sort(
        (first, second) => first.priceNaira - second.priceNaira,
      );
    }

    if (sortOrder === 'price-descending') {
      return [...filtered].sort(
        (first, second) => second.priceNaira - first.priceNaira,
      );
    }

    return filtered;
  }, [activeCategory, searchTerm, sortOrder]);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:space-y-10 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      <ProductDemoNotice />
      <MarketplaceHighlights />
      <ProductSearchFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        sortOrder={sortOrder}
        onSortChange={setSortOrder}
      />
      <p className="-mt-6 text-xs leading-5 text-gray-500" aria-live="polite">
        Showing {filteredProducts.length} sample listings. Search and sorting
        use demo data only.
      </p>

      <ProductCollectionGrid
        collection={productCollections.featured}
        products={filteredProducts}
      />
      <PromotionSection
        id="flash-sale"
        title="Flash Sale"
        description="Sample campaign banners only; no live offers are represented."
        promotions={demoPromotions}
      />
      <ProductCategorySection
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />
      <MarketplaceFeatureBanner />
      <ProductCollectionGrid
        collection={productCollections.popular}
        products={filteredProducts}
      />
      <BrandShowcase />
      <PromotionSection
        id="seasonal-deals"
        title="Seasonal Deals"
        description="Sample campaign cards only; no live offers are represented."
        promotions={demoPromotions}
      />
      <ProductCollectionGrid
        collection={productCollections.blackFriday}
        products={filteredProducts}
      />
      <ProductCollectionGrid
        collection={productCollections.holiday}
        products={filteredProducts}
      />
      <VendorPromotionBanner />
    </div>
  );
}
