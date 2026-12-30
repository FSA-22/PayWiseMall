import type { DemoPromotion } from '@/types/product';
import { ProductSection } from './ProductSection';
import { PromotionCard } from './PromotionCard';

type PromotionSectionProps = {
  id: string;
  title: string;
  description: string;
  promotions: DemoPromotion[];
};

export function PromotionSection({
  id,
  title,
  description,
  promotions,
}: PromotionSectionProps) {
  return (
    <ProductSection id={id} title={title} description={description}>
      <div className="grid gap-3 lg:grid-cols-2">
        {promotions.map((promotion) => (
          <PromotionCard key={promotion.id} promotion={promotion} />
        ))}
      </div>
    </ProductSection>
  );
}
