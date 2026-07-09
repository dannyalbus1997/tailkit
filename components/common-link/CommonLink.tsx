"use client";

import React from "react";
import Link, { type LinkProps } from "next/link";

export interface CommonLinkProps
  extends LinkProps,
    Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps> {
  children?: React.ReactNode;
  className?: string;
}

/**
 * Thin wrapper over `next/link` that stops click propagation so the link can
 * live inside clickable rows/cards without triggering their handlers.
 */
export const CommonLink = ({
  href,
  as,
  children,
  replace,
  scroll,
  prefetch,
  onClick,
  ...rest
}: CommonLinkProps) => {
  return (
    <Link
      href={href}
      as={as}
      replace={replace}
      scroll={scroll}
      prefetch={prefetch}
      onClick={(e) => {
        e?.stopPropagation();
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </Link>
  );
};

export default CommonLink;
