import React from 'react';
import { Button } from '../ui/button';
import Image from 'next/image';

type ButtonVariant = 'primary' | 'secondary' | 'tertiary';

type Action = {
  label: string;
  icon?: string;
  onClick?: () => void;
  href?: string;
  variant?: ButtonVariant;
  ariaLabel?: string;
};

type BodyTextBlockProps = {
  title?: string;
  body: string | React.ReactNode;
  body2?: string | React.ReactNode;
  body3?: string | React.ReactNode;
  action?: Action;
  className?: string;
  align?: 'left' | 'center';
};

export const BodyTextBlock = ({
  title,
  body,
  body2,
  body3,
  action,
  className = '',
  align = 'left',
}: BodyTextBlockProps) => {
  const alignment =
    align === 'center'
      ? 'text-center items-center lg:text-left lg:items-start'
      : 'text-left items-start';

  const variant =
    action?.variant === 'tertiary'
      ? 'outline'
      : action?.variant ?? 'primary';

  return (
    <article
      className={`max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-xl text-center xl:text-left  flex items-center xl:items-start flex-col gap-6 ${alignment} ${className}`}
      aria-labelledby={title ? 'body-text-title' : undefined}
    >
      {title && (
        <h2 id="body-text-title" className="text-xl font-semibold">
          {title}
        </h2>
      )}

      <p className="desc-text ">{body}</p>
      <p className="desc-text ">{body2}</p>
      <p className="desc-text ">{body3}</p>

      {action &&
        (action.href ? (
          <Button
            href={action.href}
            variant={variant}
            colorScheme={action.variant === 'secondary' ? 'accent' : 'brand'}
            fitContent
            className={action.variant === 'tertiary' ? 'md:w-sm lg:w-fit' : ''}
            aria-label={action.ariaLabel || action.label}
            rightIcon={
              action.icon ? (
                <Image
                  src={action.icon}
                  alt=""
                  width={12}
                  height={12}
                  className="h-auto w-auto"
                />
              ) : undefined
            }
          >
            {action.label}
          </Button>
        ) : (
          <Button
            variant={variant}
            colorScheme={action.variant === 'secondary' ? 'accent' : 'brand'}
            fitContent
            className={action.variant === 'tertiary' ? 'md:w-sm lg:w-fit' : ''}
            onClick={action.onClick}
            aria-label={action.ariaLabel || action.label}
            rightIcon={
              action.icon ? (
                <Image
                  src={action.icon}
                  alt=""
                  width={12}
                  height={12}
                  className="h-auto w-auto"
                />
              ) : undefined
            }
          >
            {action.label}
          </Button>
        ))}
    </article>
  );
};
