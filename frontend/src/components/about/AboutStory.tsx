export function AboutStory() {
  return (
    <section
      aria-labelledby="about-story-heading"
      className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
    >
      <h2
        id="about-story-heading"
        className="text-2xl font-bold tracking-tight text-gray-900 sm:text-display-xs"
      >
        Who We Are
      </h2>
      <div className="mt-5 max-w-5xl space-y-4 text-sm leading-6 text-gray-700 sm:text-base">
        <p>
          PayWise Mall is an online commerce platform where participating
          vendors can present products through digital storefronts and
          customers can browse what is available.
        </p>
        <p>
          The platform is designed for both online-only businesses and
          businesses that already operate physical locations. A physical shop
          is not required to join PayWise Mall.
        </p>
        <p>
          PayWise Mall also supports customers who want to save towards
          products they choose. Savings goals and progress are distinct from
          custody of funds or a customer-held wallet balance.
        </p>
      </div>
    </section>
  );
}
