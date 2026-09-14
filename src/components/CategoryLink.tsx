import { Link } from "react-router";
import type { ReactNode } from 'react';
interface CategoryLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}
export default function CategoryLink({
  href,
  className,
  children
}: CategoryLinkProps) {
  return <Link to={href} className={className}>
      {children}
    </Link>;
}
