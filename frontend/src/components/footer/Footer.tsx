import Link from 'next/link';
import Image from 'next/image';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary-5 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-3 gap-x-2 gap-y-8 md:grid-cols-4 md:gap-10">
          <Link
            href="/"
            className="order-2 col-span-1 flex max-w-fit items-center md:order-1"
          >
            <Image
              src="/icons/logo-2.svg"
              alt="PayWise Mall"
              height={72}
              width={142}
              className="h-auto w-28 sm:w-36"
            />
          </Link>
          <nav className="order-1 col-span-3 md:order-2 md:col-span-2">
            <h3 className="text-lg font-semibold sub-title-text space-y-2">
              Quick Links
            </h3>

            <div className="grid grid-cols-3 gap-3 text-sm sm:gap-6">
              <ul className="space-y-2 desc-text text-xs">
                <li>
                  <Link href="/" className="hover:underline">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:underline">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="hover:underline">
                    Products
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:underline">
                    Savings Plan
                  </Link>
                </li>
              </ul>

              <ul className="space-y-2 desc-text text-xs">
                <li>
                  <Link
                    href="/#vendor-registration-status"
                    className="hover:underline"
                  >
                    Become a Vendor
                  </Link>
                </li>
                <li>
                  <Link href="/#faq-heading" className="hover:underline">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:underline">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/returns" className="hover:underline">
                    Return Policy
                  </Link>
                </li>
              </ul>

              <ul className="space-y-2 desc-text text-xs">
                <li>
                  <Link href="/contact" className="hover:underline">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/track-order" className="hover:underline">
                    Track Order
                  </Link>
                </li>
                <li>
                  <Link href="/promotions" className="hover:underline">
                    Promotion
                  </Link>
                </li>
              </ul>
            </div>
          </nav>

          <div className="order-3 col-span-2 space-y-2 md:col-span-1">
            <h3 className="text-lg font-semibold sub-title-text">
              Connect With Us
            </h3>

            <div className="mb-6 flex items-center gap-3" aria-hidden="true">
              <Image src="/icons/facebook.svg" height={28} width={28} alt="" />
              <Image
                src="/icons/instagram-fill.svg"
                height={28}
                width={28}
                alt=""
              />
              <Image src="/icons/x-line.svg" height={28} width={28} alt="" />
              <Image src="/icons/linkedin.svg" height={28} width={28} alt="" />
            </div>
            <p className="mb-6 text-xs text-white/80">
              Social links are not available yet.
            </p>

            <div className="space-y-2">
              <p className="font-medium">Get the App</p>
              <div className="flex items-center gap-3" aria-hidden="true">
                <Image
                  src="/icons/apple-store.svg"
                  alt=""
                  width={28}
                  height={28}
                />
                <Image
                  src="/icons/play-store.svg"
                  alt=""
                  width={28}
                  height={28}
                />
              </div>
              <p className="text-xs text-white/80">
                App links are not available yet.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-1 pt-4 mt-4 text-center desc-text text-sm text-gray-300">
          &copy; {year} PayWise Mall. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
