import Image from 'next/image';
import Link from 'next/link';
import type { MouseEventHandler } from 'react';

type CTAProps = {
  text: string;
  imageUrl: string;
  href: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

type LocationDisplayProps = {
  text: string;
  imageUrl: string;
};

const linkClasses =
  'flex-center gap-1 rounded-sm text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2';

export const InlineCTA2 = ({ text, imageUrl, href, onClick }: CTAProps) => {
  return (
    <Link href={href} onClick={onClick} className={linkClasses}>
      <Image src={imageUrl} alt="" aria-hidden="true" height={18} width={18} />
      <span className="desc-text text-xs font-medium">{text}</span>
    </Link>
  );
};

export const InlineCTA = ({ text, imageUrl, href, onClick }: CTAProps) => {
  return (
    <Link href={href} onClick={onClick} className={linkClasses}>
      <span className="desc-text text-xs font-medium">{text}</span>
      <Image src={imageUrl} alt="" aria-hidden="true" height={12} width={12} />
    </Link>
  );
};

export const LocationDisplay = ({ text, imageUrl }: LocationDisplayProps) => {
  return (
    <div className="flex-center gap-1 text-foreground">
      <Image src={imageUrl} alt="" aria-hidden="true" height={14} width={14} />
      <span className="desc-text text-xs font-medium">{text}</span>
    </div>
  );
};
