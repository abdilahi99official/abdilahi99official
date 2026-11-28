import { publicNavigation } from "@/config/navigation";
import { Navbar, type NavbarProps } from "@/components/navigation/Navbar";

export type PublicHeaderProps = Omit<NavbarProps, "items">;

/** Public site header backed by the shared responsive navigation primitive. */
export function PublicHeader({
  navLabel = "Main navigation",
  ...props
}: PublicHeaderProps) {
  return <Navbar items={publicNavigation} navLabel={navLabel} {...props} />;
}
