import { BodyTextBlock } from "../shared/TextComponent";
import { HeroImage } from "../ui/hero/HeroImage";

const HomeAboutUs = () => {
  return (
    <section
      className="w-full flex flex-col bg-card items-center mx-auto"
      aria-labelledby="home-about-us-heading"
    >
      <h2
        id="home-about-us-heading"
        className=" sub-title-text"
      >
        About Us
      </h2>
      <div className="w-full flex flex-col-reverse items-center mx-auto lg:flex-row xl:flex-row xl:justify-between">
        <BodyTextBlock
          align="center"
          body="At PayWise Mall, we believe that shopping should be a seamless and rewarding experience for everyone."
          body2="Our mission is to empower individuals to make their desired purchases without financial strain."
          body3="We understand the significance of smart financial planning, and that's why we've crafted a unique ecosystem that combines the joy of shopping with the wisdom of financial prudence."
          action={{
            label: "Read more",
            href: "/about",
            variant: "tertiary",
            icon: "/icons/arrow-right.svg",
          }}
        />
        <div className="relative w-full max-w-107.5 aspect-4/5 xl:w-[115%] xl:max-w-none">
          <HeroImage
            objectFit="contain"
            src="/images/home/about-us.svg"
            alt="Illustration of a shopping bag, discount tag, coins, and gift"
            className="w-full max-w-107.5 aspect-4/5 xl:w-auto xl:max-w-none"
          />
        </div>
      </div>
    </section>
  );
};

export default HomeAboutUs;
