import { aboutHeroImageNeeds } from '@/data/about';
import { AboutImagePlaceholder } from './AboutImagePlaceholder';

export function AboutHero() {
  return (
    <section
      aria-labelledby="about-heading"
      className="relative isolate px-4 pb-8 pt-10 sm:px-6 lg:px-8"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-60 bg-primary-4 sm:h-64"
      />
      <div className="mx-auto max-w-7xl">
        <h1
          id="about-heading"
          className="text-display-xs font-bold tracking-tight text-gray-900 sm:text-display-md"
        >
          About Us
        </h1>
        <p className="mt-3 max-w-4xl text-sm leading-6 text-gray-900 sm:text-base">
          PayWise Mall is an online marketplace connecting customers with
          participating vendors. Customers can discover products and save
          towards selected purchases.
        </p>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {aboutHeroImageNeeds.map((image, index) => (
            <AboutImagePlaceholder
              key={image}
              label={image}
              className={`aspect-[1.05] sm:aspect-[1.15] ${
                index % 2 === 1 ? 'md:-mt-3' : 'md:mt-3'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
