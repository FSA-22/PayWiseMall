'use client';

import { useCallback, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { Heart } from 'lucide-react';
import { Card, CardContent, CardMedia } from '../ui/card';
import { Button } from '../ui/button';
import { Vendor } from '@/types/vendor';

type vendorCarProps = {
  vendor: Vendor;
};

const FAVORITES_KEY = 'favorites';
const FAVORITES_CHANGE_EVENT = 'paywise:favorites-change';

function readFavoriteIds(): string[] {
  if (typeof window === 'undefined') return [];

  try {
    const stored = window.localStorage.getItem(FAVORITES_KEY);
    if (!stored) return [];

    const favorites: unknown = JSON.parse(stored);
    return Array.isArray(favorites)
      ? favorites.filter((favorite): favorite is string => typeof favorite === 'string')
      : [];
  } catch {
    return [];
  }
}

function subscribeToFavorites(onStoreChange: () => void) {
  if (typeof window === 'undefined') return () => {};

  const onStorage = (event: StorageEvent) => {
    if (event.key === FAVORITES_KEY || event.key === null) onStoreChange();
  };

  window.addEventListener('storage', onStorage);
  window.addEventListener(FAVORITES_CHANGE_EVENT, onStoreChange);

  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(FAVORITES_CHANGE_EVENT, onStoreChange);
  };
}

function getServerFavoriteSnapshot() {
  return false;
}

export const VendorCard = ({ vendor }: vendorCarProps) => {
  const getFavoriteSnapshot = useCallback(
    () => readFavoriteIds().includes(vendor.id),
    [vendor.id],
  );
  const isFavorite = useSyncExternalStore(
    subscribeToFavorites,
    getFavoriteSnapshot,
    getServerFavoriteSnapshot,
  );

  const handleFavoriteToggle = () => {
    const favorites = readFavoriteIds();
    const updatedFavorites = favorites.includes(vendor.id)
      ? favorites.filter((id) => id !== vendor.id)
      : [...favorites, vendor.id];

    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(updatedFavorites));
      window.dispatchEvent(new Event(FAVORITES_CHANGE_EVENT));
    } catch {
      // Keep the current snapshot if storage is unavailable.
    }
  };

  return (
    <article aria-label={`${vendor.name} storefront`} className="w-full py-1">
      <Card className="relative h-full rounded-lg bg-card border-0">
        <CardContent className="flex h-full flex-col gap-5 p-5">
          <div className="flex justify-end">
            <Button
              type="button"
              variant="ghost"
              colorScheme="neutral"
              size="sm"
              iconOnly
              aria-label={
                isFavorite
                  ? `Remove ${vendor.name} from favorites`
                  : `Add ${vendor.name} to favorites`
              }
              aria-pressed={isFavorite}
              onClick={handleFavoriteToggle}
              className="rounded-full p-1 text-gray-500 hover:text-accent-400"
            >
              <Heart
                aria-hidden="true"
                className={`h-6 w-6 fill-current transition-colors duration-200 ${isFavorite ? 'text-accent-400' : 'text-gray-400'}`}
              />
            </Button>
          </div>
          <CardMedia
            objectFit="contain"
            className="flex h-32 w-full items-center justify-center"
          >
            <Image
              src={vendor.logo}
              alt={`${vendor.name} logo`}
              width={200}
              height={200}
              className="h-full w-full object-contain"
            />
          </CardMedia>
          <h3 className="text-center text-lg font-semibold text-gray-900">
            {vendor.name}
          </h3>
        </CardContent>
      </Card>
    </article>
  );
};
