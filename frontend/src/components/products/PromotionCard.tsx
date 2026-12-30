import {
  Armchair,
  Camera,
  Package,
  ShoppingBag,
  type LucideIcon,
} from 'lucide-react';
import {
  Card,
  CardBadge,
  CardContent,
  CardMedia,
} from '@/components/ui/card';
import type { DemoPromotion, ProductIconName } from '@/types/product';
import { productColorStyles } from './productColorStyles';

const promotionIcons: Record<ProductIconName, LucideIcon> = {
  basket: Package,
  shirt: ShoppingBag,
  sofa: Armchair,
  car: Package,
  headphones: Package,
  speaker: Package,
  beauty: Package,
  watch: Package,
  camera: Camera,
  desk: Armchair,
  shoe: ShoppingBag,
  bag: ShoppingBag,
};

const nairaFormatter = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0,
});

type PromotionCardProps = {
  promotion: DemoPromotion;
};

export function PromotionCard({ promotion }: PromotionCardProps) {
  const PromotionIcon = promotionIcons[promotion.icon];
  const colorStyle = productColorStyles[promotion.color];

  return (
    <article className="h-full min-w-0">
      <Card
        layout="horizontal"
        spacing="sm"
        className={`min-h-52 items-center rounded-xl border-transparent p-5 shadow-none sm:min-h-60 sm:p-7 ${colorStyle.background}`}
      >
        <CardContent className="relative z-10 flex-1 p-0">
          <CardBadge className="bg-tertiary-1 font-semibold uppercase tracking-wide text-white">
            {promotion.badge} · Demo
          </CardBadge>
          <h3 className="mt-3 text-base font-semibold text-foreground sm:text-lg">
            {promotion.title}
          </h3>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            {promotion.description}
          </p>
          <p className="mt-3 text-xs text-muted-foreground">Sample price</p>
          <p className="text-xl font-bold text-foreground sm:text-2xl">
            <s className="mr-2 text-sm font-normal text-muted-foreground">
              {nairaFormatter.format(promotion.previousPriceNaira)}
            </s>
            {nairaFormatter.format(promotion.priceNaira)}
          </p>
        </CardContent>
        <CardMedia
          className={`flex size-24 shrink-0 items-center justify-center rounded-full bg-card/70 ${colorStyle.foreground} sm:size-36`}
        >
          <PromotionIcon
            aria-hidden="true"
            className="size-12 stroke-[1.3] sm:size-20"
          />
        </CardMedia>
      </Card>
    </article>
  );
}
