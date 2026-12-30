import Image from 'next/image';

type Props = {
  testimonial: {
    name: string;
    role: string;
    avatar: string;
    message: string;
  };
};

export function TestimonialCard({ testimonial }: Props) {
  return (
    <figure
      className="relative w-full max-w-80 sm:max-w-sm"
      aria-label={`Testimonial from ${testimonial.name}`}
    >
      {/* Frame container */}
      <div className="relative w-full">
        {/* Decorative frame image */}
        <Image
          src="/images/testimonials/testimonial-frame.svg"
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, 384px"
          className="object-contain pointer-events-none select-none"
          aria-hidden="true"
        />

        {/* Content */}
        <div className="absolute w-16 h-16 -top-2 xl:top-0 left-4  sm:left-8 ">
          <Image
            src={'/images/testimonials/upper-quote.svg'}
            fill
            alt=""
            aria-hidden="true"
          />
        </div>
        <div className="relative px-6 py-8 flex flex-col gap-4">
          {/* Avatar */}

          <div className="absolute -top-2 xl:top-0 left-30 sm:left-35 translate-x-1/2">
            <Image
              src={testimonial.avatar}
              alt={`${testimonial.name} profile picture`}
              width={44}
              height={44}
              className="rounded-full object-cover shadow-md"
            />
          </div>

          {/* Quote */}
          <blockquote className="max-w-sm mt-4 text-micro leading-relaxed text-gray-700 lg:mt-6 sm:text-xs">
            <p>{testimonial.message}</p>
          </blockquote>

          {/* Author */}
          <figcaption className="w-full text-center mt-1">
            <p className="text-sm font-semibold text-gray-900">
              {testimonial.name}
            </p>
            <p className="hidden text-micro text-gray-500 sm:block">
              {testimonial.role}
            </p>
          </figcaption>
        </div>

        <div className="absolute w-16 h-16 -bottom-2 xl:bottom-0 right-4 sm:right-8 ">
          <Image
            src={'/images/testimonials/down-quote.svg'}
            fill
            alt=""
            aria-hidden="true"
          />
        </div>
      </div>
    </figure>
  );
}
