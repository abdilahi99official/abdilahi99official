"use client";

import { RouteErrorFallback } from "@/components/shared/RouteErrorFallback";

type ProjectsErrorProps = {
  error: Error & { digest?: string };
  retry: () => void;
};

export default function ProjectsError({ retry }: ProjectsErrorProps) {
  return <RouteErrorFallback audience="public" retry={retry} />;
}
