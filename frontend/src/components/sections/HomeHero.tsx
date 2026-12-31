import Image from "next/image";
import { HeroImage } from "../ui/hero/HeroImage";
import { HeroText } from "../ui/hero/HeroText";
import { Button } from "../ui/button";

export const HomeHero = () => {
  return (
    <div className="hero-rapper">
      <section
        className="hero-1 overflow-visible pt-12"
        aria-labelledby="home-hero-heading"
      >
        <div className="home-hero-content-rapper">
          <HeroText
            align="center"
            headingId="home-hero-heading"
            title={[
              { text: "Shop Smarter,", className: "text-white" },
              { text: "Live Better", className: "text-secondary-2" },
            ]}
            body={[
              {
                text: "Browse through an extensive range of products meticulously selected to cater for your every need.",
                className: "text-white max-md:px-6",
              },
              {
                text: "From fashion-forward apparel to cutting-edge electronics, we've got it all.",
                className: "text-white max-md:px-6",
              },
            ]}
          />

          <Button
            href="/products"
            variant="secondary"
            fitContent
            className="mx-auto text-card rounded-xl px-5 py-3.5 text-base lg:mx-0"
            rightIcon={
              <Image
                height={14}
                width={14}
                alt=""
                src="/icons/badge-basket-white.svg"
                className="w-auto h-auto"
              />
            }
          >
            <span className="sm:hidden">Begin Shopping</span>
            <span className="max-sm:hidden"> Begin Shopping Experience</span>
          </Button>
        </div>

        <div className="home-hero-1-image-rapper">
          <HeroImage
            src="/images/home/shopping-man.webp"
            alt="Man carrying colorful shopping bags"
            className="aspect-4/5 w-full max-w-107.5 xl:aspect-4/5 xl:w-[115%] xl:max-w-none "
          />
        </div>
      </section>

      <section className="hero-2" aria-labelledby="home-savings-heading">
        <div className="home-hero-2-image-rapper">
          <HeroImage
            src="/images/home/excited-woman.webp"
            alt="Woman enjoying a day of shopping"
            // objectFit="cover"
            className=" aspect-4/5  w-full max-w-107.5 xl:aspect-4/5 xl:w-[115%] xl:max-w-none "
          />
        </div>

        <div className="home-hero-content-rapper xl:mr-25">
          <HeroText
            align="center"
            headingLevel="h2"
            headingId="home-savings-heading"
            title={[
              { text: "Building your Dream", className: "text-secondary-2" },
              { text: "Cart", className: "text-secondary-2" },
            ]}
            body={[
              {
                text: "Are you eyeing that sleek gadget, a fashionable wardrobe upgrade, or a home decor makeover? We've got your back.",
                className: "text-gray-900",
              },
              {
                text: "With our innovative savings plan, you can turn those wishlist items into tangible treasures without breaking the bank.",
                className: "text-gray-900",
              },
            ]}
          />

          <Button
            href="/products"
            variant="secondary"
            colorScheme="brand"
            fitContent
            className="mx-auto text-card rounded-xl px-5 py-3.5 text-base lg:mx-0"
            rightIcon={
              <Image
                height={14}
                width={14}
                alt="Saving button Icon"
                src="/icons/wallet.svg"
                className="w-auto h-auto"
              />
            }
          >
            Start Saving Now
          </Button>
        </div>
      </section>
    </div>
  );
};
