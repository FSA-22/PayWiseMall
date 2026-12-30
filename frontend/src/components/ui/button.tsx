import Link from 'next/link';
import type * as React from 'react';

import { cn } from '@/lib/utils';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'destructive'
  | 'link';

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type ButtonColorScheme =
  | 'brand'
  | 'neutral'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger';

type ButtonAlignment = 'start' | 'center' | 'end' | 'between';
type ResponsiveBreakpoint = 'base' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
type ResponsiveWidthValue = 'auto' | 'fit' | 'full';
type ResponsiveWidth = Partial<
  Record<ResponsiveBreakpoint, ResponsiveWidthValue>
>;

type ButtonVariantOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  colorScheme?: ButtonColorScheme;
};

type ButtonVisualProps = ButtonVariantOptions & {
  fullWidth?: boolean;
  fitContent?: boolean;
  responsiveWidth?: ResponsiveWidth;
  width?: React.CSSProperties['width'];
  align?: ButtonAlignment;
  iconOnly?: boolean;
};

type ButtonStyleOverrides = {
  backgroundColor?: React.CSSProperties['backgroundColor'];
  textColor?: React.CSSProperties['color'];
  borderColor?: React.CSSProperties['borderColor'];
  borderWidth?: React.CSSProperties['borderWidth'];
  borderRadius?: React.CSSProperties['borderRadius'];
  minWidth?: React.CSSProperties['minWidth'];
  height?: React.CSSProperties['height'];
  paddingX?: React.CSSProperties['paddingInline'];
  paddingY?: React.CSSProperties['paddingBlock'];
  fontWeight?: React.CSSProperties['fontWeight'];
  iconSpacing?: React.CSSProperties['gap'];
};

type ButtonWidthProps =
  | {
      fullWidth: true;
      fitContent?: never;
      responsiveWidth?: never;
      width?: never;
    }
  | {
      fitContent: true;
      fullWidth?: never;
      responsiveWidth?: never;
      width?: never;
    }
  | {
      responsiveWidth: ResponsiveWidth;
      fullWidth?: never;
      fitContent?: never;
      width?: never;
    }
  | {
      fullWidth?: false;
      fitContent?: false;
      responsiveWidth?: never;
      width?: React.CSSProperties['width'];
    };

type ButtonStyleProps = ButtonVariantOptions &
  ButtonStyleOverrides & {
    align?: ButtonAlignment;
    loading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    iconOnly?: boolean;
    className?: string;
    style?: React.CSSProperties;
    children: React.ReactNode;
  };

type ButtonContentProps =
  | {
      iconOnly: true;
      'aria-label': string;
      leftIcon?: never;
      rightIcon?: never;
    }
  | {
      iconOnly?: false;
      'aria-label'?: string;
      leftIcon?: React.ReactNode;
      rightIcon?: React.ReactNode;
    };

type ButtonSharedProps = ButtonStyleProps &
  ButtonContentProps &
  ButtonWidthProps;

export type ButtonActionProps = ButtonSharedProps &
  Omit<
    React.ComponentPropsWithRef<'button'>,
    | keyof ButtonStyleProps
    | keyof ButtonContentProps
    | keyof ButtonWidthProps
    | 'children'
    | 'className'
    | 'style'
    | 'type'
    | 'disabled'
    | 'href'
  > & {
    href?: never;
    type?: React.ComponentPropsWithoutRef<'button'>['type'];
    disabled?: boolean;
  };

export type ButtonNavigationProps = ButtonSharedProps &
  Omit<
    React.ComponentPropsWithRef<typeof Link>,
    | keyof ButtonStyleProps
    | keyof ButtonContentProps
    | keyof ButtonWidthProps
    | 'children'
    | 'className'
    | 'style'
    | 'href'
    | 'type'
    | 'disabled'
    | 'form'
    | 'name'
    | 'value'
  > & {
    href: React.ComponentPropsWithRef<typeof Link>['href'];
    type?: never;
    disabled?: never;
    form?: never;
    name?: never;
    value?: never;
  };

export type ButtonProps = ButtonActionProps | ButtonNavigationProps;

const variantClasses: Record<
  ButtonColorScheme,
  Record<ButtonVariant, string>
> = {
  brand: {
    primary:
      'bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 hover:shadow-md active:scale-[0.98] motion-reduce:active:scale-100',
    secondary:
      'bg-secondary-1 text-gray-900 shadow-sm hover:bg-secondary-2 hover:shadow-md active:scale-[0.98] motion-reduce:active:scale-100',
    outline:
      'border-primary-1 bg-primary-2 text-primary-5 hover:bg-primary-3 active:scale-[0.98] motion-reduce:active:scale-100',
    ghost: 'text-primary hover:bg-primary/10',
    destructive:
      'bg-error text-error-foreground shadow-sm hover:bg-error-hover hover:shadow-md active:scale-[0.98] motion-reduce:active:scale-100',
    link: 'text-primary underline-offset-4 hover:underline',
  },
  neutral: {
    primary:
      'bg-gray-900 text-white shadow-sm hover:bg-gray-800 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-200',
    secondary:
      'bg-gray-100 text-gray-900 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-50 dark:hover:bg-gray-700',
    outline:
      'border-border bg-card text-foreground hover:bg-muted dark:border-input',
    ghost: 'text-foreground hover:bg-muted',
    destructive:
      'bg-error text-error-foreground shadow-sm hover:bg-error-hover',
    link: 'text-foreground underline-offset-4 hover:underline',
  },
  accent: {
    primary:
      'bg-accent text-accent-foreground shadow-sm hover:bg-accent/90 hover:shadow-md',
    secondary:
      'bg-accent/20 text-accent-foreground hover:bg-accent/30',
    outline:
      'border-accent text-accent-foreground hover:bg-accent/10',
    ghost: 'text-accent-foreground hover:bg-accent/10',
    destructive:
      'bg-error text-error-foreground shadow-sm hover:bg-error-hover',
    link: 'text-accent-foreground underline-offset-4 hover:underline',
  },
  success: {
    primary: 'bg-success text-success-foreground shadow-sm hover:bg-success/90',
    secondary:
      'border border-success-border bg-success-muted text-success hover:bg-success-border/40',
    outline: 'border-success text-success hover:bg-success-muted',
    ghost: 'text-success hover:bg-success-muted',
    destructive:
      'bg-error text-error-foreground shadow-sm hover:bg-error-hover',
    link: 'text-success underline-offset-4 hover:underline',
  },
  warning: {
    primary: 'bg-warning text-warning-foreground shadow-sm hover:bg-warning/90',
    secondary:
      'border border-warning-border bg-warning-muted text-warning hover:bg-warning-border/40',
    outline: 'border-warning text-warning hover:bg-warning-muted',
    ghost: 'text-warning hover:bg-warning-muted',
    destructive:
      'bg-error text-error-foreground shadow-sm hover:bg-error-hover',
    link: 'text-warning underline-offset-4 hover:underline',
  },
  danger: {
    primary: 'bg-error text-error-foreground shadow-sm hover:bg-error-hover',
    secondary:
      'border border-error-border bg-error-muted text-error hover:bg-error-border/40',
    outline: 'border-error text-error hover:bg-error-muted',
    ghost: 'text-error hover:bg-error-muted',
    destructive:
      'bg-error text-error-foreground shadow-sm hover:bg-error-hover',
    link: 'text-error underline-offset-4 hover:underline',
  },
};

const sizeClasses: Record<ButtonSize, string> = {
  xs: 'min-h-6 gap-1 px-2 text-xs [&_svg:not([class*="size-"])]:size-3',
  sm: 'min-h-8 gap-1.5 px-3 text-sm',
  md: 'min-h-9 gap-2 px-4 py-2 text-sm',
  lg: 'min-h-11 gap-2 px-6 py-2.5 text-base',
  xl: 'min-h-12 gap-2.5 px-8 py-3 text-base',
};

const responsiveWidthClasses: Record<
  ResponsiveBreakpoint,
  Record<ResponsiveWidthValue, string>
> = {
  base: { auto: 'w-auto', fit: 'w-fit', full: 'w-full' },
  sm: { auto: 'sm:w-auto', fit: 'sm:w-fit', full: 'sm:w-full' },
  md: { auto: 'md:w-auto', fit: 'md:w-fit', full: 'md:w-full' },
  lg: { auto: 'lg:w-auto', fit: 'lg:w-fit', full: 'lg:w-full' },
  xl: { auto: 'xl:w-auto', fit: 'xl:w-fit', full: 'xl:w-full' },
  '2xl': { auto: '2xl:w-auto', fit: '2xl:w-fit', full: '2xl:w-full' },
};

const alignmentClasses: Record<ButtonAlignment, string> = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
};

export function buttonVariants({
  variant = 'primary',
  size = 'md',
  colorScheme = 'brand',
}: ButtonVariantOptions = {}) {
  return cn(
    'group/button relative inline-flex max-w-full min-w-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-center font-medium transition-colors outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:size-4',
    variantClasses[colorScheme][variant],
    sizeClasses[size],
  );
}

function buttonClassName(
  props: ButtonVisualProps,
  className: string | undefined,
) {
  const breakpoints = ['base', 'sm', 'md', 'lg', 'xl', '2xl'] as const;
  const widthClasses = props.fullWidth
    ? 'w-full'
    : props.fitContent
      ? 'w-fit'
      : props.responsiveWidth
        ? breakpoints.flatMap((breakpoint) => {
            const width = props.responsiveWidth?.[breakpoint];
            return width
              ? [responsiveWidthClasses[breakpoint][width]]
              : [];
          })
        : [];

  return cn(
    buttonVariants(props),
    widthClasses,
    props.align && alignmentClasses[props.align],
    props.iconOnly && 'aspect-square px-0 py-0',
    className,
  );
}

function buttonStyle(
  props: ButtonStyleOverrides & {
    style?: React.CSSProperties;
    width?: React.CSSProperties['width'];
  },
) {
  const {
    style,
    width,
    minWidth,
    height,
    paddingX,
    paddingY,
    fontWeight,
    iconSpacing,
    backgroundColor,
    textColor,
    borderColor,
    borderWidth,
    borderRadius,
  } = props;

  return {
    ...style,
    ...(width !== undefined ? { width } : {}),
    ...(minWidth !== undefined ? { minWidth } : {}),
    ...(height !== undefined ? { height } : {}),
    ...(paddingX !== undefined ? { paddingInline: paddingX } : {}),
    ...(paddingY !== undefined ? { paddingBlock: paddingY } : {}),
    ...(fontWeight !== undefined ? { fontWeight } : {}),
    ...(iconSpacing !== undefined ? { gap: iconSpacing } : {}),
    ...(backgroundColor !== undefined ? { backgroundColor } : {}),
    ...(textColor !== undefined ? { color: textColor } : {}),
    ...(borderColor !== undefined ? { borderColor } : {}),
    ...(borderWidth !== undefined ? { borderWidth } : {}),
    ...(borderRadius !== undefined ? { borderRadius } : {}),
  } satisfies React.CSSProperties;
}

function ButtonContent({
  children,
  leftIcon,
  rightIcon,
  iconOnly,
  loading,
}: Pick<
  ButtonStyleProps,
  'children' | 'leftIcon' | 'rightIcon' | 'iconOnly'
> & { loading?: boolean }) {
  return (
    <>
      {iconOnly ? (
        <span
          aria-hidden="true"
          className={cn('inline-flex', loading && 'opacity-0')}
        >
          {children}
        </span>
      ) : (
        <>
          {leftIcon && (
            <span
              aria-hidden="true"
              className={cn('inline-flex shrink-0', loading && 'opacity-0')}
            >
              {leftIcon}
            </span>
          )}
          {loading ? <span className="opacity-0">{children}</span> : children}
          {rightIcon && (
            <span
              aria-hidden="true"
              className={cn('inline-flex shrink-0', loading && 'opacity-0')}
            >
              {rightIcon}
            </span>
          )}
        </>
      )}
      {loading && (
        <span
          aria-hidden="true"
          className="absolute inset-0 m-auto size-4 animate-spin rounded-full border-2 border-current border-r-transparent motion-reduce:animate-none"
        />
      )}
    </>
  );
}

function ActionButton(props: ButtonActionProps) {
  const {
    type,
    disabled,
    loading,
    className,
    style,
    variant,
    size,
    colorScheme,
    backgroundColor,
    textColor,
    borderColor,
    borderWidth,
    borderRadius,
    minWidth,
    height,
    paddingX,
    paddingY,
    fontWeight,
    align,
    iconSpacing,
    fullWidth,
    fitContent,
    responsiveWidth,
    width,
    leftIcon,
    rightIcon,
    iconOnly,
    children,
    'aria-label': ariaLabel,
    ...buttonProps
  } = props;
  const visualProps = {
    variant,
    size,
    colorScheme,
    fullWidth,
    fitContent,
    responsiveWidth,
    width,
    align,
    iconOnly,
  };
  const styleProps = {
    style,
    width,
    backgroundColor,
    textColor,
    borderColor,
    borderWidth,
    borderRadius,
    minWidth,
    height,
    paddingX,
    paddingY,
    fontWeight,
    iconSpacing,
  };

  return (
    <button
      {...buttonProps}
      type={type}
      disabled={disabled || loading}
      aria-label={ariaLabel}
      aria-busy={loading ? true : buttonProps['aria-busy']}
      data-slot="button"
      data-variant={variant ?? 'primary'}
      data-size={size ?? 'md'}
      data-color-scheme={colorScheme ?? 'brand'}
      data-loading={loading || undefined}
      className={buttonClassName(visualProps, className)}
      style={buttonStyle(styleProps)}
    >
      <ButtonContent
        loading={loading}
        leftIcon={leftIcon}
        rightIcon={rightIcon}
        iconOnly={iconOnly}
      >
        {children}
      </ButtonContent>
    </button>
  );
}

function NavigationButton(props: ButtonNavigationProps) {
  const {
    href,
    loading,
    className,
    style,
    onClick,
    tabIndex,
    variant,
    size,
    colorScheme,
    backgroundColor,
    textColor,
    borderColor,
    borderWidth,
    borderRadius,
    minWidth,
    height,
    paddingX,
    paddingY,
    fontWeight,
    align,
    iconSpacing,
    fullWidth,
    fitContent,
    responsiveWidth,
    width,
    leftIcon,
    rightIcon,
    iconOnly,
    children,
    'aria-label': ariaLabel,
    ...linkProps
  } = props;
  const isDisabled = loading || linkProps['aria-disabled'] === true;
  const visualProps = {
    variant,
    size,
    colorScheme,
    fullWidth,
    fitContent,
    responsiveWidth,
    width,
    align,
    iconOnly,
  };
  const styleProps = {
    style,
    width,
    backgroundColor,
    textColor,
    borderColor,
    borderWidth,
    borderRadius,
    minWidth,
    height,
    paddingX,
    paddingY,
    fontWeight,
    iconSpacing,
  };

  return (
    <Link
      {...linkProps}
      href={href}
      {...(onClick
        ? {
            onClick: (event: React.MouseEvent<HTMLAnchorElement>) => {
              if (isDisabled) {
                event.preventDefault();
                return;
              }
              onClick(event);
            },
          }
        : {})}
      tabIndex={isDisabled ? -1 : tabIndex}
      aria-label={ariaLabel}
      aria-busy={loading ? true : linkProps['aria-busy']}
      aria-disabled={isDisabled || linkProps['aria-disabled']}
      data-slot="button"
      data-variant={variant ?? 'primary'}
      data-size={size ?? 'md'}
      data-color-scheme={colorScheme ?? 'brand'}
      data-loading={loading || undefined}
      className={buttonClassName(visualProps, className)}
      style={buttonStyle(styleProps)}
    >
      <ButtonContent
        loading={loading}
        leftIcon={leftIcon}
        rightIcon={rightIcon}
        iconOnly={iconOnly}
      >
        {children}
      </ButtonContent>
    </Link>
  );
}

export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    return <NavigationButton {...props} />;
  }

  return <ActionButton {...props} />;
}
