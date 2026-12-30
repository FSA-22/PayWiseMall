import { BlogImagePlaceholder } from './BlogImagePlaceholder';

export function BlogHero() {
  return (
    <section
      aria-labelledby="blog-heading"
      className="relative isolate overflow-hidden bg-primary-4 px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <BlogImagePlaceholder
        description="Blog header photograph showing a workspace with a laptop and watch"
        showLabel={false}
        className="absolute inset-0 -z-10 min-h-full rounded-none border-0 bg-primary-4"
      />
      <div className="mx-auto max-w-7xl">
        <h1
          id="blog-heading"
          className="text-display-xs font-bold tracking-tight text-gray-900 sm:text-display-md"
        >
          Blog
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-900 sm:text-base">
          Practical ideas for discovering products, learning about digital
          storefronts, and planning purchases on PayWise Mall.
        </p>
        <p className="mt-3 text-xs font-medium text-gray-700">
          Editorial preview
        </p>
      </div>
      <span className="absolute bottom-3 right-4 rounded-md bg-card/80 px-3 py-1 text-xs font-medium text-gray-700 sm:bottom-4 sm:right-6">
        Header photo asset needed
      </span>
    </section>
  );
}
