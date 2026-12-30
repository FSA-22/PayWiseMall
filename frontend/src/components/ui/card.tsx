import * as React from 'react';

import { cn } from '@/lib/utils';

type CardLayout = 'vertical' | 'horizontal';
type CardSpacing = 'none' | 'sm' | 'md' | 'lg';
type CardPadding = CardSpacing;

const layoutClasses: Record<CardLayout, string> = {
  vertical: 'flex-col',
  horizontal: 'flex-row',
};

const spacingClasses: Record<CardSpacing, string> = {
  none: 'gap-0',
  sm: 'gap-2',
  md: 'gap-4',
  lg: 'gap-6',
};

const paddingClasses: Record<CardPadding, string> = {
  none: 'p-0',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
};

type CardProps = React.ComponentProps<'div'> & {
  layout?: CardLayout;
  spacing?: CardSpacing;
  padding?: CardPadding;
  interactive?: boolean;
  overflow?: 'hidden' | 'visible';
  size?: 'default' | 'sm';
};

function Card({
  className,
  layout = 'vertical',
  spacing = 'none',
  padding = 'none',
  interactive = false,
  overflow = 'hidden',
  size = 'default',
  ...props
}: CardProps) {
  return (
    <div
      data-slot="card"
      data-layout={layout}
      data-size={size}
      className={cn(
        'group/card flex min-w-0 rounded-xl border border-border bg-card text-sm text-card-foreground shadow-sm',
        layoutClasses[layout],
        spacingClasses[spacing],
        paddingClasses[padding],
        overflow === 'hidden' ? 'overflow-hidden' : 'overflow-visible',
        interactive &&
          'transition-[border-color,box-shadow] hover:border-primary/40 hover:shadow-md focus-within:ring-2 focus-within:ring-ring/50 motion-reduce:transition-none',
        className,
      )}
      {...props}
    />
  );
}

type CardHeaderProps = React.ComponentProps<'div'> & {
  align?: 'start' | 'center' | 'between';
};

const headerAlignmentClasses: Record<
  NonNullable<CardHeaderProps['align']>,
  string
> = {
  start: 'items-start',
  center: 'items-center text-center',
  between: 'flex items-start justify-between',
};

function CardHeader({
  className,
  align = 'start',
  ...props
}: CardHeaderProps) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        'group/card-header @container/card-header grid auto-rows-min gap-1 px-6 pt-6 group-data-[size=sm]/card:px-4 group-data-[size=sm]/card:pt-4 has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-6 group-data-[size=sm]/card:[.border-b]:pb-4',
        headerAlignmentClasses[align],
        className,
      )}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.ComponentProps<'h3'>) {
  return (
    <h3
      data-slot="card-title"
      className={cn(
        'font-heading text-base leading-normal font-medium group-data-[size=sm]/card:text-sm',
        className,
      )}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot="card-description"
      className={cn('text-sm text-muted-foreground', className)}
      {...props}
    />
  );
}

function CardAction({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        'col-start-2 row-span-2 row-start-1 self-start justify-self-end',
        className,
      )}
      {...props}
    />
  );
}

type CardMediaProps = React.ComponentProps<'div'> & {
  aspectRatio?: 'auto' | 'square' | 'landscape' | 'video' | 'portrait';
  objectFit?: 'cover' | 'contain';
  objectPosition?: 'center' | 'top' | 'right' | 'bottom' | 'left';
  overlay?: React.ReactNode;
  badge?: React.ReactNode;
  overflow?: 'hidden' | 'visible';
};

const aspectRatioClasses: Record<
  NonNullable<CardMediaProps['aspectRatio']>,
  string
> = {
  auto: '',
  square: 'aspect-square',
  landscape: 'aspect-[4/3]',
  video: 'aspect-video',
  portrait: 'aspect-[3/4]',
};

const objectFitClasses: Record<
  NonNullable<CardMediaProps['objectFit']>,
  string
> = {
  cover: '[&_img]:object-cover',
  contain: '[&_img]:object-contain',
};

const objectPositionClasses: Record<
  NonNullable<CardMediaProps['objectPosition']>,
  string
> = {
  center: '[&_img]:object-center',
  top: '[&_img]:object-top',
  right: '[&_img]:object-right',
  bottom: '[&_img]:object-bottom',
  left: '[&_img]:object-left',
};

function CardMedia({
  className,
  aspectRatio = 'auto',
  objectFit = 'cover',
  objectPosition = 'center',
  overlay,
  badge,
  overflow = 'hidden',
  children,
  ...props
}: CardMediaProps) {
  return (
    <div
      data-slot="card-media"
      className={cn(
        'relative min-w-0 [&_img]:h-full [&_img]:w-full',
        aspectRatioClasses[aspectRatio],
        objectFitClasses[objectFit],
        objectPositionClasses[objectPosition],
        overflow === 'hidden' ? 'overflow-hidden' : 'overflow-visible',
        className,
      )}
      {...props}
    >
      {children}
      {overlay && (
        <div className="pointer-events-none absolute inset-0">{overlay}</div>
      )}
      {badge && (
        <div className="absolute left-2 top-2 z-10">
          {badge}
        </div>
      )}
    </div>
  );
}

function CardContent({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-content"
      className={cn(
        'min-w-0 px-6 group-data-[size=sm]/card:px-4',
        className,
      )}
      {...props}
    />
  );
}

function CardFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        'flex min-w-0 items-center px-6 pb-6 group-data-[size=sm]/card:px-4 group-data-[size=sm]/card:pb-4 [.border-t]:pt-6 group-data-[size=sm]/card:[.border-t]:pt-4',
        className,
      )}
      {...props}
    />
  );
}

type CardBadgeTone =
  | 'primary'
  | 'neutral'
  | 'surface'
  | 'success'
  | 'warning'
  | 'danger';

const badgeToneClasses: Record<CardBadgeTone, string> = {
  primary: 'bg-primary text-primary-foreground',
  neutral: 'bg-muted text-muted-foreground',
  surface: 'bg-card/90 text-card-foreground ring-1 ring-border',
  success: 'bg-success-muted text-success',
  warning: 'bg-warning-muted text-warning',
  danger: 'bg-error-muted text-error',
};

type CardBadgeProps = React.ComponentProps<'span'> & {
  tone?: CardBadgeTone;
};

function CardBadge({
  className,
  tone = 'neutral',
  ...props
}: CardBadgeProps) {
  return (
    <span
      data-slot="card-badge"
      className={cn(
        'inline-flex max-w-full items-center rounded-sm px-2 py-1 text-micro font-medium leading-none',
        badgeToneClasses[tone],
        className,
      )}
      {...props}
    />
  );
}

type CardProgressProps = Omit<
  React.ComponentProps<'div'>,
  'children'
> & {
  value: number;
  max: number;
  label: string;
  valueLabel?: string;
  tone?: Extract<CardBadgeTone, 'primary' | 'success' | 'warning' | 'danger'>;
};

const progressToneClasses: Record<
  NonNullable<CardProgressProps['tone']>,
  string
> = {
  primary: 'bg-primary',
  success: 'bg-success',
  warning: 'bg-warning',
  danger: 'bg-error',
};

function CardProgress({
  value,
  max,
  label,
  valueLabel,
  tone = 'primary',
  className,
  ...props
}: CardProgressProps) {
  if (!Number.isFinite(value) || !Number.isFinite(max) || max <= 0) {
    throw new RangeError(
      'CardProgress requires finite values and a maximum greater than zero.',
    );
  }

  const currentValue = Math.min(Math.max(value, 0), max);
  const percentage = (currentValue / max) * 100;

  return (
    <div
      data-slot="card-progress"
      className={cn('min-w-0 space-y-2', className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <span className="truncate text-sm text-card-foreground">{label}</span>
        {valueLabel && (
          <span className="shrink-0 text-xs text-muted-foreground">
            {valueLabel}
          </span>
        )}
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={currentValue}
        aria-valuetext={`${currentValue} of ${max}`}
        className="h-2 w-full overflow-hidden rounded-full bg-muted"
      >
        <div
          className={cn(
            'h-full rounded-full motion-safe:transition-[width] motion-reduce:transition-none',
            progressToneClasses[tone],
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export {
  Card,
  CardAction,
  CardBadge,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMedia,
  CardProgress,
  CardTitle,
};
