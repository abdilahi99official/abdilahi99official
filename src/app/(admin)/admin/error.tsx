"use client";

import { RouteErrorFallback } from "@/components/shared/RouteErrorFallback";

type AdminErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function AdminError({ retry }: AdminErrorProps) {
  return <RouteErrorFallback audience="admin" retry={retry} />;
}
