import { aboutHighlights } from '@/data/about';

export function AboutHighlights() {
  return (
    <section
      aria-label="PayWise Mall at a glance"
      className="bg-gray-100 py-8 sm:py-10"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 text-center sm:px-6 lg:grid-cols-4 lg:px-8">
        {aboutHighlights.map((highlight) => (
          <div
            key={highlight.title}
            className="flex flex-col items-center justify-center gap-1 px-2"
          >
            <h2 className="text-base font-semibold text-gray-900 sm:text-lg">
              {highlight.title}
            </h2>
            <p className="max-w-xs text-xs leading-5 text-gray-700 sm:text-sm">
              {highlight.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
