import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export function AboutContact() {
  return (
    <section
      aria-labelledby="about-contact-heading"
      className="mx-auto grid w-full max-w-7xl gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-2 lg:gap-12 lg:px-8"
    >
      <div>
        <h2
          id="about-contact-heading"
          className="text-2xl font-bold tracking-tight text-gray-900 sm:text-display-xs"
        >
          Get in Touch
        </h2>
        <p className="mt-3 max-w-lg text-sm leading-6 text-gray-700 sm:text-base">
          Official phone, email, and office contact details will be published
          here when they are available.
        </p>
      </div>

      <Card className="rounded-xl shadow-none">
        <CardHeader className="border-b border-border px-4 py-4 sm:px-5">
          <CardTitle className="text-sm font-semibold text-card-foreground">
            We want to hear your thoughts and worries
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 sm:p-5">
          <form
            aria-describedby="about-contact-status"
            className="space-y-4"
          >
            <fieldset disabled className="space-y-4">
              <legend className="sr-only">Contact form</legend>

              <div>
                <Label htmlFor="about-contact-name" className="sr-only">
                  Full name
                </Label>
                <Input
                  id="about-contact-name"
                  name="name"
                  autoComplete="name"
                  placeholder="Full name"
                  className="input-style"
                />
              </div>

              <div>
                <Label htmlFor="about-contact-email" className="sr-only">
                  Email address
                </Label>
                <Input
                  id="about-contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Email"
                  className="input-style"
                />
              </div>

              <div>
                <Label htmlFor="about-contact-subject" className="sr-only">
                  Subject
                </Label>
                <Input
                  id="about-contact-subject"
                  name="subject"
                  placeholder="Subject"
                  className="input-style"
                />
              </div>

              <div>
                <Label htmlFor="about-contact-message" className="sr-only">
                  Message
                </Label>
                <textarea
                  id="about-contact-message"
                  name="message"
                  placeholder="Type message"
                  className="input-style min-h-32 resize-y"
                />
              </div>

              <Button type="button" variant="primary" disabled fullWidth>
                Send
              </Button>
            </fieldset>
          </form>
        </CardContent>
        <CardFooter
          id="about-contact-status"
          role="status"
          className="px-4 pb-4 sm:px-5"
        >
          <p className="text-sm text-muted-foreground">
            Contact form submissions are not available yet.
          </p>
        </CardFooter>
      </Card>
    </section>
  );
}
