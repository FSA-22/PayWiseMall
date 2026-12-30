import { ArrowRight } from "lucide-react";
import { ProductCatalog } from "./ProductCatalog";
import Image from "next/image";
import { Button } from "@/components/ui/button";

type ProductsPageProps = {
  initialSearchTerm?: string;
};

export function ProductsPage({ initialSearchTerm = '' }: ProductsPageProps) {
  return (
    <main className="w-full pt-20">
      <section
        aria-labelledby="products-hero-heading"
        className="overflow-hidden bg-gray-100"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-2 lg:px-8 lg:py-16">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary-5">
              PayWise Mall marketplace
            </p>
            <h1
              id="products-hero-heading"
              className="text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-display-lg"
            >
              Discover <span className="text-secondary-1">Unique Finds,</span>{" "}
              Every Day
            </h1>
            <p className="mt-4 max-w-xl text-base leading-7 text-gray-700 sm:text-lg">
              Explore an illustrative preview of the PayWise Mall marketplace.
              These sample listings demonstrate how participating vendors and
              products may be presented.
            </p>
            <Button
              href="#browse-by-category"
              variant="primary"
              size="lg"
              fitContent
              className="mt-6 px-6 py-3 text-sm"
              rightIcon={<ArrowRight aria-hidden="true" className="size-4" />}
            >
              Explore categories
            </Button>
          </div>

          <div
            aria-hidden="true"
            className="relative mx-auto flex aspect-[1.2] w-full max-w-xl items-center justify-center overflow-hidden rounded-4xl"
          >
            <div className="absolute -right-12 -top-16 size-56 rounded-full bg-white/60" />
            <div className="absolute -bottom-28 -left-12 size-72 rounded-full border-32 border-white/50" />
            <div className="relative flex size-40 items-center justify-center rounded-4xl bg-background-color text-primary-1 shadow-xl shadow-primary-5/10 sm:size-48">
              {/* <ShoppingBag className="size-20 stroke-[1.4] sm:size-24" /> */}
              <Image
                fill
                alt="hero products"
                src={"/images/products/hero-product-page-image.png"}
              />
            </div>
            <span className="absolute bottom-6 left-4 rounded-lg bg-background-color px-4 py-2 text-sm font-medium text-gray-900 shadow-md sm:bottom-10 sm:left-8">
              Digital storefronts
            </span>
            <span className="absolute right-4 top-6 rounded-lg bg-background-color px-4 py-2 text-sm font-medium text-gray-900 shadow-md sm:right-8 sm:top-10">
              Made for discovery
            </span>
          </div>
        </div>
      </section>

      <ProductCatalog initialSearchTerm={initialSearchTerm} />
    </main>
  );
}
