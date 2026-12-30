import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const NewsletterSection = () => {
  return (
    <section
      className="bg-primary-4 px-4 py-16"
      aria-labelledby="newsletter-heading"
    >
      <div className="mx-auto max-w-3xl text-center">
        <h2
          id="newsletter-heading"
          className="text-2xl font-bold text-gray-900 sm:text-display-sm"
        >
          Subscribe to our Newsletter
        </h2>

        <p className="mx-auto mt-3 w-full max-w-2xl text-sm text-gray-900 sm:text-base">
          Stay connected with PayWise Mall by subscribing to our newsletter.
          We regularly share updates on promotions, new product arrivals, and
          exciting features.
        </p>

        <div
          role="group"
          aria-labelledby="newsletter-heading"
          aria-describedby="newsletter-status"
          className="mx-auto mt-6 flex w-full max-w-xl flex-col items-center gap-4"
        >
          <div className="w-full text-left">
            <Label htmlFor="newsletter-email" className="sr-only text-primary-5">
              Email address
            </Label>
            <Input
              id="newsletter-email"
              type="email"
              placeholder="Enter your email address"
              disabled
              className="input-style disabled:bg-white disabled:opacity-100"
            />
          </div>
          <Button
            type="button"
            variant="primary"
            disabled
            fullWidth
            className="desc-text max-w-xl disabled:opacity-100"
          >
            Subscribe
          </Button>
        </div>

        <p
          id="newsletter-status"
          className="mt-4 text-sm text-gray-900"
          role="status"
        >
          Newsletter sign-up is not available yet.
        </p>
      </div>
    </section>
  );
};

export default NewsletterSection;
