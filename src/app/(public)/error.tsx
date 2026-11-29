"use client";

import { RouteErrorFallback } from "@/components/shared/RouteErrorFallback";

type PublicErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function PublicError({ retry }: PublicErrorProps) {
  return <RouteErrorFallback audience="public" retry={retry} />;
}
