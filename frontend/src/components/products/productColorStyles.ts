import type { ProductCategory } from '@/types/product';

export const productColorStyles: Record<
  ProductCategory['color'],
  { background: string; foreground: string }
> = {
  teal: {
    background: 'bg-primary-3',
    foreground: 'text-primary-5',
  },
  gold: {
    background: 'bg-accent/20',
    foreground: 'text-accent-foreground',
  },
  pink: {
    background: 'bg-accent-300/30',
    foreground: 'text-foreground',
  },
  gray: {
    background: 'bg-muted',
    foreground: 'text-muted-foreground',
  },
};
