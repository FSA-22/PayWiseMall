'use client';

import { useRef, useState } from 'react';
import {
  KeyRound,
  PackageCheck,
  PiggyBank,
  Store,
  UsersRound,
  type LucideIcon,
} from 'lucide-react';
import { aboutServices, type AboutServiceIcon } from '@/data/about';
import { AboutImagePlaceholder } from './AboutImagePlaceholder';
import { Button } from '@/components/ui/button';

const serviceIcons: Record<AboutServiceIcon, LucideIcon> = {
  store: Store,
  storefront: PackageCheck,
  savings: PiggyBank,
  plans: KeyRound,
  protection: UsersRound,
};

export function AboutServices() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const activeService = aboutServices[activeIndex];

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    const nextIndex =
      event.key === 'ArrowRight' || event.key === 'ArrowDown'
        ? (index + 1) % aboutServices.length
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
          ? (index - 1 + aboutServices.length) % aboutServices.length
          : event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? aboutServices.length - 1
              : null;

    if (nextIndex === null) return;

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <section
      aria-labelledby="about-services-heading"
      className="w-full py-10 sm:py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2
          id="about-services-heading"
          className="text-2xl font-bold tracking-tight text-gray-900 sm:text-display-xs"
        >
          Our Services
        </h2>

        <div
          role="tablist"
          aria-label="PayWise Mall services"
          aria-orientation="horizontal"
          className="mt-5 flex gap-2 sm:gap-3"
        >
          {aboutServices.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            const isSelected = index === activeIndex;

            return (
              <Button
                key={service.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                variant="outline"
                colorScheme="neutral"
                size="md"
                id={`about-service-tab-${service.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="about-service-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveIndex(index)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                aria-label={service.title}
                className={`h-16 min-w-0 flex-1 flex-col gap-1 rounded-xl border text-micro transition-colors sm:w-20 sm:flex-none sm:text-xs ${
                  isSelected
                    ? 'border-secondary-1 bg-secondary-1 text-gray-900'
                    : 'border-gray-200 bg-gray-50 text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon aria-hidden="true" className="size-5" />
                <span>{service.shortLabel}</span>
              </Button>
            );
          })}
        </div>
      </div>

      <div
        id="about-service-panel"
        role="tabpanel"
        aria-labelledby={`about-service-tab-${activeService.id}`}
        tabIndex={0}
        className="mt-4 bg-gray-100"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-display-xs font-medium text-gray-900">
              {String(activeIndex + 1).padStart(2, '0')}
            </p>
            <h3 className="mt-3 text-lg font-semibold text-gray-900">
              {activeService.title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-700 sm:text-base">
              {activeService.description}
            </p>
          </div>
          <AboutImagePlaceholder
            label={activeService.imageNeed}
            className="aspect-video w-full rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
}
