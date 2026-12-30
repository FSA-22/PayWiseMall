import Image from 'next/image';

export function AboutVendorStory() {
  return (
    <section
      aria-labelledby="about-vendor-story-heading"
      className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
    >
      <h2
        id="about-vendor-story-heading"
        className="text-2xl font-bold tracking-tight text-gray-900 sm:text-display-xs"
      >
        Vendor Story
      </h2>
      <figure className="mt-5">
        <Image
          src="/images/home/vendor-promo.png"
          alt="A small business owner using a tablet among clothing and shipping boxes"
          width={900}
          height={600}
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 92vw, 1216px"
          className="aspect-video w-full rounded-xl object-cover"
        />
        <figcaption className="mt-3 max-w-4xl text-sm leading-6 text-gray-700">
          PayWise Mall is designed to help participating vendors present their
          products to customers through digital storefronts.
        </figcaption>
      </figure>
    </section>
  );
}
