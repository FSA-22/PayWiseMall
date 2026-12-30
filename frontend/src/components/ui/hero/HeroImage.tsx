
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface HeroImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  overlay?: boolean;
  rounded?: boolean;
  className?: string;
}

export const HeroImage = ({
  src,
  alt,
  // priority = false,
  rounded = true,
  className,
}: HeroImageProps) => {
  return (
    <div
      className={cn(
        'relative mx-auto flex w-full max-w-full items-center justify-center sm:max-w-lg md:max-w-xlg lg:max-w-2xl xl:max-w-3xl',
        rounded && 'rounded-2xl',
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={600}
        height={600}
        // priority={priority}
        className="
          w-full h-auto
          object-contain
          select-none
        "
      />
    </div>
  );
};
