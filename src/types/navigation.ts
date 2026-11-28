import type { HTMLAttributeAnchorTarget, ReactNode } from "react";

/** Shared link shape used by the navigation configuration and UI. */
export type NavigationItem = {
  label: ReactNode;
  href: string;
  current?: boolean;
  target?: HTMLAttributeAnchorTarget;
  rel?: string;
};
