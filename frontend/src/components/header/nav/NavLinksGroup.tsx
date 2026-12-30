import { navItems } from '@/constants';
import { NavLink } from './TopNavbar';
import type { MouseEventHandler } from 'react';

type NavLinksGroupProps = {
  vertical?: boolean;
  onNavigate?: MouseEventHandler<HTMLAnchorElement>;
};

export const NavLinksGroup = ({
  vertical = false,
  onNavigate,
}: NavLinksGroupProps) => {
  return (
    <>
      {navItems.map(({ href, name }) => (
        <li key={href} className="list-none">
          <NavLink href={href} onClick={onNavigate} vertical={vertical}>
            {name}
          </NavLink>
        </li>
      ))}
    </>
  );
};
