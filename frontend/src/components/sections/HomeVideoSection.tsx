import Image from 'next/image';
import { Button } from '../ui/button';

export const HomeVideoSection = () => {
  return (
    <section
      className="w-full bg-white mt-6 sm:mt-12"
      aria-labelledby="home-video-heading"
    >
      <div className="mx-auto max-w-7xl px-2 sm:px-4 lg:px-6">
        {/* Use article for standalone meaningful block */}
        <article className="flex flex-col items-center text-center gap-8">
          {/* Title */}
          <header>
            <h2
              id="home-video-heading"
              className="text-2xl font-bold sm:text-display-sm"
            >
              Become Our Vendor
            </h2>
          </header>

          <figure className="w-full max-w-[1200px]">
            <div className="aspect-[2/1] overflow-hidden rounded-2xl shadow-md lg:aspect-[1200/520]">
              <Image
                src="/images/home/vendor-promo.png"
                alt="Vendor preparing online orders while using a tablet"
                width={900}
                height={599}
                sizes="(max-width: 768px) calc(100vw - 32px), (max-width: 1280px) calc(100vw - 48px), 1200px"
                className="h-full w-full object-cover"
              />
            </div>

            <figcaption
              id="video-description"
              className="mx-auto desc-text max-w-lg text-center mt-4 space-y-4 text-sm"
            >
              <p className="">
                Are you a passionate entrepreneur or a creative mind looking to
                showcase your products to a broader audience? Look no further!
              </p>
              <p>
                Paywise Mall is an online marketplace where vendors can
                showcase their products and reach customers.
              </p>
            </figcaption>
          </figure>

          <Button
            type="button"
            variant="primary"
            disabled
            fitContent
            className="md:w-sm lg:w-fit desc-text"
            aria-describedby="vendor-registration-status"
          >
            Start Selling Today
          </Button>
          <p
            id="vendor-registration-status"
            className="text-sm text-gray-700"
            role="status"
          >
            Vendor registration is not available yet.
          </p>
        </article>
      </div>
    </section>
  );
};
