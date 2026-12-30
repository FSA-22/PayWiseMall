import { vendors } from '@/data/vendors';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { Button } from '@/components/ui/button';
import { VendorCard } from './VendorCard';

export const BestSellers = () => {
  return (
    <section
      aria-labelledby="featured-vendors-heading"
      className="py-10 w-full mx-auto"
    >
      <div className="container mx-auto space-y-8 h-full sm:space-y-10 px-4">
        <h2
          id="featured-vendors-heading"
          className="mx-auto w-full text-center text-2xl font-bold sm:text-display-sm"
        >
          Explore Our Vendors
        </h2>

        {/* MOBILE → MD: CAROUSEL */}
        <div className="block lg:hidden">
          <Carousel
            opts={{
              align: 'start',
              dragFree: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {vendors.map((vendor) => (
                <CarouselItem
                  key={vendor.id}
                  className="
                    pl-4
                    basis-[85%]
                    sm:basis-[60%]
                    md:basis-[45%]
                  "
                >
                  <VendorCard vendor={vendor} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        <div
          className="
            hidden lg:grid lg:grid-cols-3 xl:grid-cols-5
            gap-4
          "
        >
          {vendors.map((vendor) => (
            <VendorCard key={vendor.id} vendor={vendor} />
          ))}
        </div>
        <div className="w-full flex-center">
          <Button
            href="/products"
            variant="outline"
            colorScheme="brand"
            fitContent
            className="mx-auto"
          >
            View Products
          </Button>
        </div>
      </div>
    </section>
  );
};
