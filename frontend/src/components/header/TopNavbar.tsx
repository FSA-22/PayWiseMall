'use client';

import Image from 'next/image';
import { UserActions } from '../UserActions';
import { NavLinksGroup } from './nav/NavLinksGroup';
import { useCallback, useState } from 'react';
import { MobileDrawer } from './MobileDrawer';
import Link from 'next/link';

export const TopNavbar = () => {
  const [open, setOpen] = useState(false);
  const openDrawer = useCallback(() => setOpen(true), []);
  const closeDrawer = useCallback(() => setOpen(false), []);

  return (
    <div className="mx-auto flex max-w-6xl items-center justify-between bg-card py-3 text-card-foreground max-sm:px-6">
      <div className="flex-center gap-6">
        <Link href="/" aria-label="PayWise Mall home">
          <Image
            src="/icons/logo.svg"
            alt=""
            height={41}
            width={80}
            className="h-auto w-20 max-sm:w-16"
            loading="eager"
          />
        </Link>
        <nav aria-label="Primary navigation" className="hidden sm:block">
          <ul className="flex items-center gap-6">
            <NavLinksGroup />
          </ul>
        </nav>
      </div>
      <UserActions menuOpen={open} onMenuClick={openDrawer} />
      <MobileDrawer open={open} onClose={closeDrawer} />
    </div>
  );
};
