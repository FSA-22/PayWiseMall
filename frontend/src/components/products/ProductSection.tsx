import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

type ProductSectionProps = {
  id: string;
  title: string;
  description: string;
  children: ReactNode;
  actionLabel?: string;
  actionHref?: string;
};

export function ProductSection({
  id,
  title,
  description,
  children,
  actionLabel,
  actionHref,
}: ProductSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-28 space-y-4"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <h2
            id={headingId}
            className="text-xl font-semibold text-gray-900 sm:text-display-xs"
          >
            {title}
          </h2>
          <p className="text-sm leading-6 text-gray-500">{description}</p>
        </div>
        {actionLabel && actionHref && (
          <Link
            href={actionHref}
            className="inline-flex items-center gap-1 text-sm font-medium text-primary-5 hover:underline"
          >
            {actionLabel}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}
