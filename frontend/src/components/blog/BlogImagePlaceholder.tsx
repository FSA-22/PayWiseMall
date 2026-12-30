import { cn } from '@/lib/utils';

interface BlogImagePlaceholderProps {
  description: string;
  className?: string;
  showLabel?: boolean;
}

export function BlogImagePlaceholder({
  description,
  className,
  showLabel = true,
}: BlogImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`Blog image asset needed: ${description}`}
      className={cn(
        'flex min-h-32 items-center justify-center rounded-lg border border-dashed border-gray-300 bg-gray-100 p-4 text-center',
        className,
      )}
    >
      {showLabel && (
        <span className="text-sm font-medium text-gray-700">
          Blog image needed
        </span>
      )}
    </div>
  );
}
