'use client';

import { SearchInput } from '../shared/SearchAnything';
import { InlineCTA, InlineCTA2, LocationDisplay } from '../InlineCTA';

export const BottomNavbar = () => {
  return (
    <div className="hidden w-full bg-primary-2 sm:block">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 py-3 text-white">
        <div className="flex-center gap-5">
          <InlineCTA2
            text="Category"
            imageUrl="/icons/menu-02.svg"
            href="/products#browse-by-category"
          />
          <InlineCTA2
            text="Sellers"
            imageUrl="/icons/user-multiple-03.svg"
            href="/#featured-vendors-heading"
          />
        </div>

        <div className="ml-2 max-w-sm flex-1">
          <SearchInput />
        </div>

        <div className="flex-center gap-4">
          <InlineCTA
            text="Become a Vendor"
            imageUrl="/icons/arrow-up-right.svg"
            href="/#vendor-registration-status"
          />
          <InlineCTA
            text="Download Our App"
            imageUrl="/icons/arrow-up-right.svg"
            href="/#download-app"
          />
          <LocationDisplay
            text="Ikeja, Lagos 1105001"
            imageUrl="/icons/location-user-04.svg"
          />
        </div>
      </div>
    </div>
  );
};
