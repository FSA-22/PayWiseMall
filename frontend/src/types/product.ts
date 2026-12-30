export type ProductCategoryId =
  | 'groceries'
  | 'fashion'
  | 'home'
  | 'automotive'
  | 'devices'
  | 'beauty';

export type ProductIconName =
  | 'basket'
  | 'shirt'
  | 'sofa'
  | 'car'
  | 'headphones'
  | 'speaker'
  | 'beauty'
  | 'watch'
  | 'camera'
  | 'desk'
  | 'shoe'
  | 'bag';

export type ProductCategory = {
  id: ProductCategoryId;
  name: string;
  icon: ProductIconName;
  color: 'teal' | 'gold' | 'pink' | 'gray';
};

export type DemoProduct = {
  id: string;
  name: string;
  category: ProductCategoryId;
  vendor: string;
  priceNaira: number;
  previousPriceNaira?: number;
  rating: number;
  soldCount: number;
  availability: string;
  badge: string;
  icon: ProductIconName;
  color: ProductCategory['color'];
};

export type ProductCollection = {
  id: string;
  title: string;
  description: string;
  productIds: readonly string[];
};

export type DemoPromotion = {
  id: string;
  title: string;
  description: string;
  badge: string;
  priceNaira: number;
  previousPriceNaira: number;
  icon: ProductIconName;
  color: ProductCategory['color'];
};

export type DemoBrand = {
  id: string;
  name: string;
  category: string;
  since: string;
  rating: number;
  soldCount: number;
  color: ProductCategory['color'];
};
