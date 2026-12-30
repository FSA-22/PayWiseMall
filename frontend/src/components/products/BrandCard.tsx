import type { DemoBrand } from '@/types/product';
import {
  Card,
  CardContent,
  CardMedia,
} from '@/components/ui/card';

const brandColors = {
  teal: 'bg-primary text-primary-foreground',
  gold: 'bg-accent text-accent-foreground',
  pink: 'bg-tertiary-1 text-primary-foreground',
  gray: 'bg-muted-foreground text-background',
};

type BrandCardProps = {
  brand: DemoBrand;
};

export function BrandCard({ brand }: BrandCardProps) {
  return (
    <article className="h-full min-w-0">
      <Card className="h-full rounded-lg">
        <CardMedia
          aspectRatio="landscape"
          className="flex items-center justify-center rounded-md bg-muted"
        >
          <span
            aria-hidden="true"
            className={`flex size-16 items-center justify-center rounded-full text-2xl font-bold ${brandColors[brand.color]}`}
          >
            {brand.name.slice(0, 1)}
          </span>
        </CardMedia>
        <CardContent className="flex flex-1 flex-col p-4">
          <p className="text-micro uppercase tracking-wide text-muted-foreground">
            {brand.since}
          </p>
          <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-semibold text-card-foreground">
            {brand.name}
          </h3>
          <p className="mt-1 text-xs text-muted-foreground">{brand.category}</p>
          <div className="mt-auto border-t border-border pt-2">
            <p className="text-xs text-muted-foreground">
              {brand.rating} star sample rating
            </p>
            <p className="mt-1 text-micro text-muted-foreground">
              {brand.soldCount.toLocaleString('en-NG')} sample items sold
            </p>
          </div>
        </CardContent>
      </Card>
    </article>
  );
}
