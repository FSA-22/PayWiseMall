import { demoBrands } from '@/data/products';
import { BrandCard } from './BrandCard';
import { ProductSection } from './ProductSection';

export function BrandShowcase() {
  return (
    <ProductSection
      id="top-selling-brands"
      title="Top Selling Brands"
      description="Illustrative vendor cards. Ratings and sales figures are sample data."
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {demoBrands.map((brand) => (
          <BrandCard key={brand.id} brand={brand} />
        ))}
      </div>
    </ProductSection>
  );
}
