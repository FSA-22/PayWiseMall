import { aboutBrandLogoSlots } from '@/data/about';
import { AboutImagePlaceholder } from './AboutImagePlaceholder';

export function AboutBrands() {
  return (
    <section
      aria-labelledby="about-brands-heading"
      className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
    >
      <h2
        id="about-brands-heading"
        className="text-2xl font-bold tracking-tight text-gray-900 sm:text-display-xs"
      >
        Our Brands
      </h2>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
        {aboutBrandLogoSlots.map((slot) => (
          <AboutImagePlaceholder
            key={slot}
            label={slot}
            kind="logo"
            className="h-24 min-h-24 rounded-lg bg-card sm:h-28"
          />
        ))}
      </div>
      <p className="mt-3 text-sm text-gray-600">
        Brand artwork will be added when approved logo assets are available.
      </p>
    </section>
  );
}
