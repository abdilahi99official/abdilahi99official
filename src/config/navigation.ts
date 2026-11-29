import type { NavigationItem } from "@/types/navigation";

/** Links shown in the public site header and footer. */
export const publicNavigation = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
] as const satisfies readonly NavigationItem[];

/** Links shown in the admin sidebar and mobile menu. */
export const adminNavigation = [
  { label: "Dashboard", href: "/admin" },
  { label: "Projects", href: "/admin/projects" },
] as const satisfies readonly NavigationItem[];
