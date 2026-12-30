import { ArrowRight, ShoppingBasket } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function MarketplaceFeatureBanner() {
  return (
    <section
      aria-labelledby="marketplace-feature-heading"
      className="grid gap-5 rounded-2xl bg-gray-700 p-6 text-white sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center"
    >
      <div className="max-w-3xl">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-secondary-2">
          PayWise Mall
        </p>
        <h2
          id="marketplace-feature-heading"
          className="text-2xl font-semibold sm:text-display-sm"
        >
          Explore the marketplace at your pace
        </h2>
        <p className="mt-3 text-sm leading-6 text-white/85">
          Discover participating vendors and products as the marketplace
          catalogue grows. Customer savings options and terms will be shown when
          available.
        </p>
      </div>
      <ShoppingBasket
        aria-hidden="true"
        className="hidden size-20 text-primary-2 sm:block"
        strokeWidth={1.2}
      />
    </section>
  );
}

export function VendorPromotionBanner() {
  return (
    <section
      aria-labelledby="vendor-promotion-heading"
      className="grid gap-5 rounded-2xl bg-primary-2 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center"
    >
      <div className="max-w-3xl">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary-5">
          For vendors
        </p>
        <h2
          id="vendor-promotion-heading"
          className="text-2xl font-semibold text-gray-900 sm:text-display-xs"
        >
          Sell on PayWise Mall
        </h2>
        <p className="mt-3 text-sm leading-6 text-gray-700">
          PayWise Mall is an online marketplace where vendors can showcase
          their products through digital storefronts.
        </p>
      </div>
      <Button
        href="/#vendor-registration-status"
        variant="primary"
        size="lg"
        fitContent
        className="py-3 text-sm"
        rightIcon={<ArrowRight aria-hidden="true" className="size-4" />}
      >
        Vendor information
      </Button>
    </section>
  );
}
