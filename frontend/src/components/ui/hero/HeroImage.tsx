
import Image from "next/image";
import { cn } from "@/lib/utils";

interface HeroImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  rounded?: boolean;
  className?: string;
  imageClassName?: string;
  objectFit?: "contain" | "cover";
}

export const HeroImage = ({
  src,
  alt,
  rounded = true,
  className,
  imageClassName,
  objectFit = "contain",
}: HeroImageProps) => {
  return (
    <div
      className={cn(
        "relative w-full aspect-4/5",
        rounded && "rounded-2xl",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 52vw"
        className={cn(
          "select-none",
          objectFit === "cover" ? "object-cover" : "object-contain",
          imageClassName,
        )}
      />
    </div>
  );
};
