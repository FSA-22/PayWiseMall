import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AboutImagePlaceholder } from './AboutImagePlaceholder';

export function AboutNewsletter() {
  return (
    <section
      aria-labelledby="about-newsletter-heading"
      className="mx-auto mb-12 grid w-full max-w-7xl items-center gap-6 rounded-2xl bg-secondary-1/15 px-5 py-8 sm:px-8 lg:grid-cols-[1fr_auto] lg:px-10"
    >
      <div className="max-w-2xl">
        <h2
          id="about-newsletter-heading"
          className="text-2xl font-bold tracking-tight text-gray-900 sm:text-display-xs"
        >
          Updates from PayWise Mall
        </h2>
        <p className="mt-2 text-sm leading-6 text-gray-700">
          Stay informed about PayWise Mall as new public updates become
          available.
        </p>
        <div
          role="group"
          aria-labelledby="about-newsletter-heading"
          aria-describedby="about-newsletter-status"
          className="mt-5 flex flex-col gap-3 sm:flex-row"
        >
          <Label htmlFor="about-newsletter-email" className="sr-only">
            Email address
          </Label>
          <Input
            id="about-newsletter-email"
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
          id="about-newsletter-status"
          role="status"
          className="mt-3 text-sm text-gray-700"
        >
          Newsletter sign-up is not available yet.
        </p>
      </div>
      <AboutImagePlaceholder
        label="Newsletter mailbox illustration"
        kind="illustration"
        className="hidden h-36 w-44 border-0 bg-transparent lg:flex"
      />
    </section>
  );
}
