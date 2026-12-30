import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BlogImagePlaceholder } from './BlogImagePlaceholder';

export function BlogNewsletter() {
  return (
    <section
      aria-labelledby="blog-newsletter-heading"
      className="mx-auto mb-12 grid w-full max-w-7xl items-center gap-6 rounded-2xl bg-accent-300/30 px-5 py-8 sm:px-8 lg:grid-cols-[1fr_auto] lg:px-10"
    >
      <div className="max-w-2xl">
        <h2
          id="blog-newsletter-heading"
          className="text-2xl font-bold tracking-tight text-gray-900 sm:text-display-xs"
        >
          Get PayWise Mall updates
        </h2>
        <p className="mt-2 text-sm leading-6 text-gray-700">
          Stay informed as new marketplace guides and public updates become
          available.
        </p>
        <div
          role="group"
          aria-labelledby="blog-newsletter-heading"
          aria-describedby="blog-newsletter-status"
          className="mt-5 flex flex-col gap-3 sm:flex-row"
        >
          <Label htmlFor="blog-newsletter-email" className="sr-only">
            Email address
          </Label>
          <Input
            id="blog-newsletter-email"
            type="email"
            placeholder="Email address"
            disabled
            className="input-style disabled:bg-card disabled:opacity-100"
          />
          <Button
            type="button"
            variant="primary"
            disabled
            responsiveWidth={{ base: 'full', sm: 'fit' }}
            className="sm:w-40"
          >
            Sign Up
          </Button>
        </div>
        <p
          id="blog-newsletter-status"
          role="status"
          className="mt-3 text-sm text-gray-700"
        >
          Newsletter sign-up is not available yet.
        </p>
      </div>
      <BlogImagePlaceholder
        description="Red mailbox newsletter illustration"
        className="h-36 w-full rounded-xl bg-accent-300/20 lg:w-44"
      />
    </section>
  );
}
