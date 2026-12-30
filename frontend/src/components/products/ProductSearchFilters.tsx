'use client';

import { ArrowUpDown, Search } from 'lucide-react';
import { productCategories } from '@/data/products';
import type { ProductCategoryId } from '@/types/product';
import { Button } from '@/components/ui/button';

export type ProductSortOrder =
  | 'featured'
  | 'price-ascending'
  | 'price-descending';

type ProductSearchFiltersProps = {
  searchTerm: string;
  onSearchChange: (searchTerm: string) => void;
  activeCategory: ProductCategoryId | 'all';
  onCategoryChange: (categoryId: ProductCategoryId | 'all') => void;
  sortOrder: ProductSortOrder;
  onSortChange: (sortOrder: ProductSortOrder) => void;
};

const sortOptions: { value: ProductSortOrder; label: string }[] = [
  { value: 'featured', label: 'Featured first' },
  { value: 'price-ascending', label: 'Price: low to high' },
  { value: 'price-descending', label: 'Price: high to low' },
];

function isProductSortOrder(value: string): value is ProductSortOrder {
  return sortOptions.some((option) => option.value === value);
}

export function ProductSearchFilters({
  searchTerm,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  sortOrder,
  onSortChange,
}: ProductSearchFiltersProps) {
  return (
    <section
      aria-label="Search and sort sample products"
      className="space-y-3"
    >
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative min-w-0 flex-1">
          <label htmlFor="product-search" className="sr-only">
            Search sample products
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-500"
          />
          <input
            id="product-search"
            type="search"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search sample products"
            className="h-11 w-full rounded-lg border border-gray-300 bg-white pl-10 pr-4 text-sm text-gray-900 placeholder:text-gray-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-5"
          />
        </div>
        <label className="flex h-11 items-center gap-2 rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-700">
          <ArrowUpDown
            aria-hidden="true"
            className="size-4 shrink-0 text-gray-500"
          />
          <span className="sr-only">Sort sample products</span>
          <select
            value={sortOrder}
            onChange={(event) => {
              if (isProductSortOrder(event.target.value)) {
                onSortChange(event.target.value);
              }
            }}
            className="min-w-36 bg-transparent outline-none"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div
        role="group"
        aria-label="Filter sample products by category"
        className="flex flex-wrap items-center gap-2"
      >
        <Button
          variant="outline"
          colorScheme="neutral"
          size="sm"
          type="button"
          aria-pressed={activeCategory === 'all'}
          onClick={() => onCategoryChange('all')}
          className={`rounded-full px-4 py-2 transition-colors ${
            activeCategory === 'all'
              ? 'border-primary-1 bg-primary-3 text-primary-5 hover:bg-primary-3'
              : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          All categories
        </Button>
        {productCategories.map((category) => (
          <Button
            key={category.id}
            variant="outline"
            colorScheme="neutral"
            size="sm"
            type="button"
            aria-pressed={activeCategory === category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`rounded-full px-4 py-2 transition-colors ${
              activeCategory === category.id
                ? 'border-primary-1 bg-primary-3 text-primary-5 hover:bg-primary-3'
                : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {category.name}
          </Button>
        ))}
      </div>
    </section>
  );
}
