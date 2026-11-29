"use client";

import { usePathname } from "next/navigation";
import { RouteErrorFallback } from "@/components/shared/RouteErrorFallback";

type AppErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function AppError({ retry }: AppErrorProps) {
  const pathname = usePathname();
  const audience = pathname.startsWith("/admin") ? "admin" : "public";

  return <RouteErrorFallback audience={audience} retry={retry} />;
}
