"use client";

import { RouteErrorFallback } from "@/components/shared/RouteErrorFallback";

type LoginErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function LoginError({ retry }: LoginErrorProps) {
  return <RouteErrorFallback audience="auth" retry={retry} />;
}
