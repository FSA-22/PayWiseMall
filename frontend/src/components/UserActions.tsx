'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from './ui/button';
import { SearchInput } from './shared/SearchAnything';

type MenuProps = {
  menuOpen: boolean;
  onMenuClick: () => void;
};

export const UserActions = ({ menuOpen, onMenuClick }: MenuProps) => {
  const [showSearch, setShowSearch] = useState(false);

  const handleMenuClick = () => {
    setShowSearch(false);
    onMenuClick();
  };

  return (
    <div className="relative flex items-center gap-3">
      <Button
        type="button"
        variant="ghost"
        colorScheme="neutral"
        size="sm"
        iconOnly
        aria-label={showSearch ? 'Close search' : 'Open search'}
        aria-expanded={showSearch}
        aria-controls="mobile-header-search"
        onClick={() => setShowSearch((prev) => !prev)}
        className="sm:hidden"
      >
        <Image
          src="/icons/searching.svg"
          height={16}
          width={16}
          alt=""
          className="size-4"
        />
      </Button>

      <div
        id="mobile-header-search"
        hidden={!showSearch}
        className="absolute top-16 -right-6 z-50 w-screen max-w-sm animate-in fade-in zoom-in-95 sm:hidden"
      >
        <div className="w-full rounded-2xl border border-border bg-card shadow-lg">
          <SearchInput />
        </div>
      </div>

      <Button
        type="button"
        variant="ghost"
        colorScheme="neutral"
        size="sm"
        iconOnly
        aria-label="Shopping cart is not available yet"
        title="Shopping cart is not available yet"
        disabled
      >
        <Image
          src="/icons/badge-basket.svg"
          height={16}
          width={16}
          alt=""
          className="size-4"
        />
      </Button>
      <Button
        href="/auths"
        variant="ghost"
        colorScheme="neutral"
        size="sm"
        iconOnly
        aria-label="Sign in or create an account"
      >
        <Image
          src="/icons/badge-user.svg"
          height={16}
          width={16}
          alt=""
          className="size-4"
        />
      </Button>
      <Button
        href="/about#about-contact-heading"
        variant="ghost"
        colorScheme="neutral"
        size="sm"
        iconOnly
        aria-label="Get help and contact PayWise Mall"
      >
        <Image
          src="/icons/help-circle.svg"
          height={16}
          width={16}
          alt="help-circle"
          className="size-4"
        />
      </Button>

      <Button
        type="button"
        variant="ghost"
        colorScheme="neutral"
        size="sm"
        iconOnly
        aria-label={
          menuOpen ? 'Navigation menu is open' : 'Open navigation menu'
        }
        aria-haspopup="dialog"
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation-drawer"
        onClick={handleMenuClick}
        className="sm:hidden"
      >
        <Image
          src="/icons/menu-05.svg"
          height={16}
          width={16}
          alt="menu-05"
          className="size-4"
        />
      </Button>

      <Button
        href="/auths"
        variant="primary"
        className="hidden rounded-4xl py-3 sm:flex sm:w-50"
      >
        Create Account
      </Button>
    </div>
  );
};
