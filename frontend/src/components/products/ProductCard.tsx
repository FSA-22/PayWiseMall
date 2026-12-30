import {
  Armchair,
  Camera,
  CarFront,
  Headphones,
  Package,
  Shirt,
  ShoppingBasket,
  Speaker,
  Watch,
  type LucideIcon,
} from 'lucide-react';
import {
  Card,
  CardBadge,
  CardContent,
  CardMedia,
} from '@/components/ui/card';
import { getProductCategoryName } from '@/data/products';
import type { DemoProduct, ProductIconName } from '@/types/product';
import { productColorStyles } from './productColorStyles';

const productIcons: Record<ProductIconName, LucideIcon> = {
  basket: ShoppingBasket,
  shirt: Shirt,
  sofa: Armchair,
  car: CarFront,
  headphones: Headphones,
  speaker: Speaker,
  beauty: Package,
  watch: Watch,
  camera: Camera,
  desk: Armchair,
  shoe: Package,
  bag: Package,
};

const nairaFormatter = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  maximumFractionDigits: 0,
});

function formatSamplePrice(priceNaira: number) {
  return nairaFormatter.format(priceNaira);
}

type ProductCardProps = {
  product: DemoProduct;
};

export function ProductCard({ product }: ProductCardProps) {
  const ProductIcon = productIcons[product.icon];
  const colorStyle = productColorStyles[product.color];

  return (
    <article className="h-full min-w-0">
      <Card className="h-full rounded-lg" interactive>
        <CardMedia
          aspectRatio="landscape"
          objectFit="contain"
          className={`aspect-[1.25] flex items-center justify-center ${colorStyle.background} ${colorStyle.foreground}`}
          badge={
            <CardBadge className="bg-tertiary-1 font-semibold uppercase tracking-wide text-white">
              Demo
            </CardBadge>
          }
        >
          <ProductIcon
            aria-hidden="true"
            className="size-16 stroke-[1.3] sm:size-20"
          />
          <span className="absolute bottom-2 right-2 z-10">
            <CardBadge tone="surface">{product.badge}</CardBadge>
          </span>
        </CardMedia>

        <CardContent className="flex min-h-0 flex-1 flex-col p-3">
          <p className="text-micro font-medium uppercase tracking-wide text-muted-foreground">
            {getProductCategoryName(product.category)}
          </p>
          <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-semibold leading-5 text-card-foreground">
            {product.name}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">
            {product.rating} star sample rating
          </p>
          <p className="mt-2 text-base font-bold text-card-foreground">
            {formatSamplePrice(product.priceNaira)}
          </p>
          {product.previousPriceNaira !== undefined && (
            <p className="text-xs text-muted-foreground">
              <span className="sr-only">Previous sample price: </span>
              <s>{formatSamplePrice(product.previousPriceNaira)}</s>
              <span className="ml-1 text-tertiary-1">demo price</span>
            </p>
          )}

          <div className="mt-auto border-t border-border pt-2">
            <p className="truncate text-micro text-muted-foreground">
              {product.soldCount.toLocaleString('en-NG')} sample sold
            </p>
            <p className="mt-1 truncate text-micro text-primary">
              {product.vendor}
            </p>
            <p className="mt-1 text-micro text-muted-foreground">
              {product.availability}
            </p>
          </div>
        </CardContent>
      </Card>
    </article>
  );
}
