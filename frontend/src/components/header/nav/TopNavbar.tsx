"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { MouseEventHandler, ReactNode } from "react";

interface TopNavbarProps {
  href: string;
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  vertical?: boolean;
}

export const NavLink = ({
  href,
  children,
  onClick,
  vertical = false,
}: TopNavbarProps) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={`relative rounded-sm text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
        isActive
          ? "font-semibold text-black"
          : "font-medium text-foreground hover:text-black"
      } ${vertical ? "block py-1" : ""}`}
    >
      {children}

      {isActive && (
        <span
          aria-hidden="true"
          className={`absolute left-0 right-0 h-0.5 w-full rounded bg-secondary-1 ${
            vertical ? "bottom-0" : "-bottom-2"
          }`}
        />
      )}
    </Link>
  );
};
