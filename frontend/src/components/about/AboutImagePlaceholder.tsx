import { cn } from '@/lib/utils';

interface AboutImagePlaceholderProps {
  label: string;
  kind?: 'photo' | 'logo' | 'illustration';
  className?: string;
}

const kindLabels = {
  photo: 'Photo',
  logo: 'Logo',
  illustration: 'Illustration',
} as const;

export function AboutImagePlaceholder({
  label,
  kind = 'photo',
  className,
}: AboutImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`${kindLabels[kind]} asset needed: ${label}`}
      className={cn(
        'flex min-h-32 items-center justify-center rounded-xl border border-dashed border-gray-300 bg-gray-100 p-4 text-center',
        className,
      )}
    >
      <span className="text-sm font-medium text-gray-700">
        {kindLabels[kind]} asset needed
      </span>
    </div>
  );
}
