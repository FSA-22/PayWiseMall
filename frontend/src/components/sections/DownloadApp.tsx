import Image from 'next/image';

const DownloadApp = () => {
  return (
    <section
      id="download-app"
      aria-labelledby="app-download-heading"
      className="w-full bg-white px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-8 xl:grid-cols-2">
        <h2
          id="app-download-heading"
          className="order-1 text-center text-2xl font-bold text-gray-900 sm:text-display-sm xl:col-start-2 xl:row-start-1 xl:text-left"
        >
          Download Our Mobile App
        </h2>

        <div className="relative order-2 mx-auto w-full max-w-[280px] xl:col-start-1 xl:row-span-2 xl:row-start-1 xl:max-w-[395px]">
          <Image
            src="/images/home/mock-up.webp"
            alt="Preview of the PayWise Mall mobile app"
            width={400}
            height={800}
            sizes="(max-width: 1279px) 280px, 395px"
            className="h-auto w-full object-contain"
          />
        </div>

        <div className="order-3 space-y-5 text-center xl:col-start-2 xl:row-start-2 xl:text-left">
          <p className="desc-text mx-auto max-w-md xl:mx-0">
            Store download links will be provided when the mobile app is
            available.
          </p>

          <div className="flex flex-wrap justify-center gap-4 xl:justify-start">
            <div className="inline-flex items-center gap-3 rounded-xl bg-black px-4 py-2 text-white">
              <Image
                src="/icons/apple.svg"
                alt=""
                width={26}
                height={26}
                aria-hidden="true"
              />
              <span className="text-left">
                <span className="block text-xs">Download on the</span>
                <span className="block text-sm font-semibold">App Store</span>
              </span>
            </div>
            <div className="inline-flex items-center gap-3 rounded-xl bg-black px-4 py-2 text-white">
              <Image
                src="/icons/playstore.svg"
                alt=""
                width={26}
                height={26}
                aria-hidden="true"
              />
              <span className="text-left">
                <span className="block text-xs">Get it on</span>
                <span className="block text-sm font-semibold">Google Play</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DownloadApp;
