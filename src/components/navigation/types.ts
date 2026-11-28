import type { HTMLAttributeAnchorTarget, ReactNode } from "react";

/** A link displayed by the shared navigation primitives. */
export type NavigationItem = {
  label: ReactNode;
  href: string;
  current?: boolean;
  target?: HTMLAttributeAnchorTarget;
  rel?: string;
};
