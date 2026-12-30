'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { X } from 'lucide-react';
import { InlineCTA } from '../InlineCTA';
import { Button } from '../ui/button';
import { NavLinksGroup } from './nav/NavLinksGroup';

type MobileDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export const MobileDrawer = ({ open, onClose }: MobileDrawerProps) => {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    if (!panel) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    const closeButton = panel.querySelector<HTMLButtonElement>(
      '[data-drawer-close]',
    );

    document.body.style.overflow = 'hidden';
    closeButton?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusableElements = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement || !lastElement) {
        event.preventDefault();
        panel.focus();
      } else if (
        event.shiftKey &&
        (document.activeElement === firstElement ||
          !panel.contains(document.activeElement))
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === lastElement ||
          !panel.contains(document.activeElement))
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  return (
    <>
      <Button
        type="button"
        variant="ghost"
        colorScheme="neutral"
        aria-label="Close navigation menu"
        aria-hidden="true"
        tabIndex={-1}
        onClick={onClose}
        className={`fixed inset-0 z-40 m-0 h-dvh w-full min-h-0 rounded-none border-0 bg-black/40 p-0 shadow-none transition-opacity hover:bg-black/40 focus-visible:ring-0 focus-visible:ring-offset-0 sm:hidden motion-reduce:transition-none ${
          open
            ? 'visible pointer-events-auto opacity-100'
            : 'invisible pointer-events-none opacity-0'
        }`}
      >
        <span className="sr-only">Dismiss navigation menu</span>
      </Button>

      <div
        ref={panelRef}
        id="mobile-navigation-drawer"
        role="dialog"
        aria-modal={open ? true : undefined}
        aria-labelledby="mobile-navigation-heading"
        aria-hidden={!open}
        inert={!open}
        tabIndex={-1}
        className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-[min(80vw,24rem)] flex-col overflow-y-auto border-r border-border bg-card text-card-foreground shadow-xl transition-transform duration-300 sm:hidden motion-reduce:transition-none ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-border p-4">
          <h2 id="mobile-navigation-heading" className="sr-only">
            Mobile navigation
          </h2>
          <Link href="/" onClick={onClose} aria-label="PayWise Mall home">
            <Image
              src="/icons/logo.svg"
              alt=""
              height={41}
              width={80}
              className="h-auto w-16"
              loading="eager"
            />
          </Link>

          <Button
            type="button"
            variant="ghost"
            colorScheme="neutral"
            size="sm"
            iconOnly
            aria-label="Close navigation menu"
            onClick={onClose}
            data-drawer-close
          >
            <X aria-hidden="true" className="size-5" />
          </Button>
        </div>

        <nav aria-label="Mobile navigation" className="p-4">
          <ul className="flex flex-col gap-4">
            <NavLinksGroup vertical onNavigate={onClose} />
          </ul>
        </nav>

        <div className="flex flex-col gap-6 p-4">
          <div className="h-px bg-border" />
          <InlineCTA
            text="Become a Vendor"
            imageUrl="/icons/arrow-up-right.svg"
            href="/#vendor-registration-status"
            onClick={onClose}
          />
          <InlineCTA
            text="Download Our App"
            imageUrl="/icons/arrow-up-right.svg"
            href="/#download-app"
            onClick={onClose}
          />
          <Button
            href="/auths"
            variant="primary"
            fullWidth
            className="rounded-xl py-3"
            onClick={onClose}
          >
            Create Account
          </Button>
        </div>
      </div>
    </>
  );
};
