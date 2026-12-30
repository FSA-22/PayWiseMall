import {
  Armchair,
  CarFront,
  Flower2,
  Headphones,
  Shirt,
  ShoppingBasket,
  type LucideIcon,
} from 'lucide-react';
import type { ProductCategory } from '@/types/product';
import { Button } from '@/components/ui/button';
import { productColorStyles } from './productColorStyles';

const categoryIcons: Record<ProductCategory['icon'], LucideIcon> = {
  basket: ShoppingBasket,
  shirt: Shirt,
  sofa: Armchair,
  car: CarFront,
  headphones: Headphones,
  speaker: Headphones,
  beauty: Flower2,
  watch: Headphones,
  camera: Headphones,
  desk: Armchair,
  shoe: Shirt,
  bag: ShoppingBasket,
};

type ProductCategoryCardProps = {
  category: ProductCategory;
  isSelected: boolean;
  onSelect: (categoryId: ProductCategory['id']) => void;
};

export function ProductCategoryCard({
  category,
  isSelected,
  onSelect,
}: ProductCategoryCardProps) {
  const CategoryIcon = categoryIcons[category.icon];
  const colorStyle = productColorStyles[category.color];

  return (
    <li>
      <Button
        variant="ghost"
        colorScheme="neutral"
        fullWidth
        align="start"
        type="button"
        aria-pressed={isSelected}
        onClick={() => onSelect(category.id)}
        className={`min-h-32 flex-col items-start justify-between rounded-lg p-4 text-left transition-shadow hover:shadow-md sm:min-h-40 sm:p-5 ${
          isSelected
            ? 'ring-2 ring-primary-1'
            : 'border border-transparent'
        } ${colorStyle.background} ${colorStyle.foreground}`}
      >
        <CategoryIcon aria-hidden="true" className="size-8" strokeWidth={1.6} />
        <span className="text-sm font-semibold text-gray-900">
          {category.name}
        </span>
      </Button>
    </li>
  );
}
