'use client';

import type { ProductCategoryId } from '@/types/product';
import { productCategories } from '@/data/products';
import { ProductCategoryCard } from './ProductCategoryCard';
import { ProductSection } from './ProductSection';

type ProductCategorySectionProps = {
  activeCategory: ProductCategoryId | 'all';
  onSelectCategory: (categoryId: ProductCategoryId | 'all') => void;
};

export function ProductCategorySection({
  activeCategory,
  onSelectCategory,
}: ProductCategorySectionProps) {
  return (
    <ProductSection
      id="browse-by-category"
      title="Shop by Category"
      description="Choose a category to filter the sample product listings."
    >
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {productCategories.map((category) => (
          <ProductCategoryCard
            key={category.id}
            category={category}
            isSelected={activeCategory === category.id}
            onSelect={onSelectCategory}
          />
        ))}
      </ul>
    </ProductSection>
  );
}
