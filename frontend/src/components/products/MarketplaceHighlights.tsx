import {
  Headphones,
  ShieldCheck,
  ShoppingBasket,
  Store,
  type LucideIcon,
} from 'lucide-react';
import { marketplaceHighlights } from '@/data/products';
import { Card } from '@/components/ui/card';

const highlightIcons: Record<
  (typeof marketplaceHighlights)[number]['icon'],
  LucideIcon
> = {
  store: Store,
  basket: ShoppingBasket,
  shield: ShieldCheck,
  headphones: Headphones,
};

export function MarketplaceHighlights() {
  return (
    <section aria-label="Marketplace highlights">
      <Card className="rounded-xl shadow-none">
        <ul className="grid divide-y divide-border sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {marketplaceHighlights.map(({ title, description, icon }) => {
            const HighlightIcon = highlightIcons[icon];

            return (
              <li
                key={title}
                className="flex items-center gap-3 px-4 py-4 sm:px-5"
              >
                <HighlightIcon
                  aria-hidden="true"
                  className="size-6 shrink-0 text-primary-1"
                />
                <div>
                  <h2 className="text-sm font-semibold text-gray-900">
                    {title}
                  </h2>
                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    {description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Card>
    </section>
  );
}
