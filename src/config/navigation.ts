import type { NavigationItem } from "@/types/navigation";

/** Links shown in the public site header and footer. */
export const publicNavigation = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Writing", href: "/writing" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
] as const satisfies readonly NavigationItem[];

/** Links shown in the admin sidebar and mobile menu. */
export const adminNavigation = [
  { label: "Dashboard", href: "/admin" },
  { label: "Projects", href: "/admin/projects" },
  { label: "Writing", href: "/admin/writing" },
  { label: "Resume", href: "/admin/resume" },
  { label: "Media", href: "/admin/media" },
  { label: "Settings", href: "/admin/settings" },
] as const satisfies readonly NavigationItem[];
