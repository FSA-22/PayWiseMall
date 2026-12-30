import type { DemoProduct, ProductCollection } from '@/types/product';
import { ProductCard } from './ProductCard';
import { ProductSection } from './ProductSection';

type ProductCollectionGridProps = {
  collection: ProductCollection;
  products: DemoProduct[];
};

export function ProductCollectionGrid({
  collection,
  products,
}: ProductCollectionGridProps) {
  const collectionProducts = products.filter((product) =>
    collection.productIds.includes(product.id),
  );

  return (
    <ProductSection
      id={collection.id}
      title={collection.title}
      description={collection.description}
    >
      {collectionProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {collectionProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="rounded-lg border border-dashed border-gray-300 bg-gray-100 px-4 py-8 text-center text-sm text-gray-500">
          No sample listings match these filters in this collection.
        </p>
      )}
    </ProductSection>
  );
}
